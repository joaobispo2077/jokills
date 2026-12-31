import { readFileSync } from 'node:fs';
import { isDeepStrictEqual, TextDecoder } from 'node:util';

const utf8 = new TextDecoder('utf-8', { fatal: true });

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function readTemplate(path, label) {
  let template;
  try {
    template = JSON.parse(utf8.decode(readFileSync(path)));
  } catch {
    throw new Error(`${label} must be a readable JSON template.`);
  }

  if (!isObject(template) || !isObject(template.Resources)) {
    throw new Error(`${label} must contain a Resources object.`);
  }
  if (Object.values(template.Resources).some((resource) => !isObject(resource) ||
    typeof resource.Type !== 'string' || !resource.Type.trim())) {
    throw new Error(`${label} must give every resource a Type.`);
  }
  for (const section of ['Parameters', 'Outputs']) {
    if (Object.hasOwn(template, section) && !isObject(template[section])) {
      throw new Error(`${label} must use an object for ${section}.`);
    }
  }
  return template;
}

function summarizeSection(baseline, candidate) {
  const counts = { retained: 0, added: 0, removed: 0, changed: 0 };
  for (const [logicalId, definition] of Object.entries(baseline)) {
    if (!Object.hasOwn(candidate, logicalId)) {
      counts.removed += 1;
    } else if (isDeepStrictEqual(candidate[logicalId], definition)) {
      counts.retained += 1;
    } else {
      counts.changed += 1;
    }
  }
  counts.added = Object.keys(candidate).filter((id) => !Object.hasOwn(baseline, id)).length;
  return counts;
}

function compare(baseline, candidate) {
  const resources = summarizeSection(baseline.Resources, candidate.Resources);
  const parameters = summarizeSection(baseline.Parameters ?? {}, candidate.Parameters ?? {});
  const outputs = summarizeSection(baseline.Outputs ?? {}, candidate.Outputs ?? {});
  const resourceTypeChanges = Object.entries(baseline.Resources).filter(([id, resource]) =>
    Object.hasOwn(candidate.Resources, id) && candidate.Resources[id].Type !== resource.Type).length;
  const differences = [resources, parameters, outputs].some(({ added, removed, changed }) =>
    added > 0 || removed > 0 || changed > 0);
  return {
    result: differences ? 'review' : 'match',
    resources,
    resourceTypeChanges,
    parameters,
    outputs,
  };
}

const paths = process.argv.slice(2);
if (paths.length !== 2) {
  process.stderr.write('Usage: node compare-cloudformation-templates.mjs <baseline.json> <synthesized.json>\n');
  process.exitCode = 2;
} else {
  try {
    const report = compare(readTemplate(paths[0], 'Baseline'), readTemplate(paths[1], 'Candidate'));
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    process.exitCode = report.result === 'match' ? 0 : 1;
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 2;
  }
}
