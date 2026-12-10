import { readFileSync } from 'node:fs'

const requiredTargetFields = ['execution', 'revision', 'environment']
const optionalTargetFields = ['project', 'pipeline', 'service', 'infrastructure', 'attempt']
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
  if (args.length !== 1) {
    console.error('Usage: node review-run.mjs <evidence.json>')
    return 2
  }

  let input
  try {
    const evidence = new TextDecoder('utf-8', { fatal: true }).decode(readFileSync(args[0]))
    input = JSON.parse(evidence)
  } catch {
    console.error('Could not read a UTF-8 JSON evidence file.')
    return 2
  }

  const expected = input?.expected
  if (!isRecord(expected) || !isTarget(expected.target) || !['gate', 'diff', 'deploy'].every(kind => isStep(expected[kind]))) {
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
