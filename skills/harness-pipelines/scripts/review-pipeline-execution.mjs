import { readFileSync } from 'node:fs'

const requiredTargetFields = ['execution', 'revision', 'environment']
const presetFields = ['account', 'organization', 'project', 'pipeline', 'environment', 'service', 'infrastructure']
const optionalTargetFields = [...presetFields.filter(field => field !== 'environment'), 'attempt']
const selectors = ['gate', 'diff', 'deploy']
const targetFields = [...requiredTargetFields, ...optionalTargetFields]
const changeFields = ['additions', 'updates', 'removals', 'replacements']

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function isLabel(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function isTarget(value) {
  return isRecord(value)
    && requiredTargetFields.every(field => isLabel(value[field]))
    && optionalTargetFields.every(field => value[field] === undefined || isLabel(value[field]))
}

function isStep(value) {
  return isRecord(value) && isLabel(value.stage) && isLabel(value.step)
}

function onlyKeys(value, fields) {
  return isRecord(value) && Object.keys(value).every(key => fields.includes(key))
}

function isPreset(value) {
  return onlyKeys(value, ['target', ...selectors])
    && onlyKeys(value.target, presetFields)
    && presetFields.every(field => isLabel(value.target[field]))
    && selectors.every(key => isStep(value[key]) && onlyKeys(value[key], ['stage', 'step']))
}

function readJson(path) {
  const text = new TextDecoder('utf-8', { fatal: true }).decode(readFileSync(path))
  return JSON.parse(text)
}

function matchesStep(evidence, target, step) {
  return isStep(evidence)
    && isTarget(evidence.target)
    && evidence.stage === step.stage
    && evidence.step === step.step
    && targetFields.every(field => evidence.target[field] === target[field])
}

function reviewDiff(diff, expected) {
  if (!matchesStep(diff, expected.target, expected.diff) || diff.status !== 'completed') {
    return null
  }

  const counts = diff.changes
  if (!isRecord(counts) || !changeFields.every(field => Number.isSafeInteger(counts[field]) && counts[field] >= 0)) {
    return null
  }

  return Object.fromEntries(changeFields.map(field => [field, counts[field]]))
}

function reviewGate(gate, expected, changes) {
  if (!matchesStep(gate, expected.target, expected.gate)) {
    return { state: 'hold', reason: 'missing-or-mismatched-gate' }
  }
  if (gate.status !== 'waiting') {
    return { state: 'hold', reason: 'gate-not-waiting' }
  }
  if (changes === null) {
    return { state: 'hold', reason: 'missing-or-mismatched-completed-diff' }
  }
  if (changes.removals > 0 || changes.replacements > 0) {
    return { state: 'hold', reason: 'removal-or-replacement-needs-review' }
  }
  return { state: 'ready-for-human-review', reason: 'matched-waiting-gate-and-completed-diff' }
}

function reviewDeploy(deploy, expected) {
  if (!matchesStep(deploy, expected.target, expected.deploy)) {
    return { state: 'unverified', reason: 'missing-or-mismatched-deploy-step' }
  }
  if (deploy.status === 'skipped') {
    return { state: 'skipped', reason: 'deploy-step-skipped' }
  }
  if (deploy.status === 'succeeded') {
    return { state: 'verified', reason: 'matching-deploy-step-succeeded' }
  }
  return { state: 'unverified', reason: 'deploy-step-success-not-confirmed' }
}

function main(args) {
  const check = args[0] === '--check-preset' && args.length === 2
  const reuse = args[0] === '--preset' && args.length === 3
  if (!check && !reuse && (args.length !== 1 || args[0].startsWith('--'))) {
    console.error('Usage: node review-pipeline-execution.mjs [--preset <preset.json>] <evidence.json>')
    console.error('       node review-pipeline-execution.mjs --check-preset <preset.json>')
    return 2
  }

  let input
  let preset
  try {
    if (check || reuse) {
      preset = readJson(args[1])
      if (!isPreset(preset)) {
        console.error('Invalid preset. Check the target fields and step selectors.')
        return 2
      }
      if (check) {
        console.log('Preset structure valid.')
        return 0
      }
    }
    input = readJson(reuse ? args[2] : args[0])
  } catch {
    console.error('Could not read a UTF-8 JSON input file.')
    return 2
  }

  let expected = input?.expected
  if (reuse) {
    if (!onlyKeys(expected, ['target']) || !onlyKeys(expected.target, ['execution', 'revision', 'attempt'])) {
      console.error('With a preset, supply only execution, revision and optional attempt in expected.target.')
      return 2
    }
    expected = { ...preset, target: { ...preset.target, ...expected.target } }
  }
  if (!isRecord(expected) || !isTarget(expected.target) || !selectors.every(kind => isStep(expected[kind]))) {
    console.error('Expected a target and stage and step selectors for gate, diff, and deploy.')
    return 2
  }

  const changes = reviewDiff(input.diff, expected)
  const review = {
    gate: reviewGate(input.gate, expected, changes),
    deploy: reviewDeploy(input.deploy, expected),
    changes,
  }
  console.log(JSON.stringify(review, null, 2))
  return 0
}

process.exitCode = main(process.argv.slice(2))
