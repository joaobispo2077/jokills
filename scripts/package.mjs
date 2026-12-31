import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { unzipSync, zipSync } from 'fflate'
import semver from 'semver'

const files = {
  'commit-changelog': ['references/commit-release-example.md', 'references/logical-commit-groups.md'],
  'harness-pipelines': ['references/discover-pipeline.md', 'references/run-review.md', 'scripts/review-pipeline-execution.mjs'],
  'jokit-audit': ['references/example-report.md'],
  'sls-to-cdk-migration': ['references/migration-review.md', 'scripts/compare-cloudformation-templates.mjs'],
}

export const manifests = Object.keys(files).map(name => 'skills/' + name + '/SKILL.md')
const paths = Object.entries(files).flatMap(([name, extras]) =>
  ['SKILL.md', ...extras].map(file => 'skills/' + name + '/' + file)).sort()

export function readPublicFile(path) {
  assert(lstatSync(path).isFile(), 'Expected a regular file')
  const text = new TextDecoder('utf-8', { fatal: true }).decode(readFileSync(path)).replaceAll('\r\n', '\n')
  assert(!/[\0\u2014\u200b-\u200f\u202a-\u202e]|\b[A-Z]:[\\/]|\/(?:Users|home|mnt)\/|file:\/\/|\\\\|[\w.+-]+@[\w.-]+\.[a-z]+|-----BEGIN .*PRIVATE KEY|github_pat_|gh[pousr]_[a-z0-9]{20,}|AKIA[A-Z0-9]{16}/i.test(text),
    'Review potential private data or unsupported characters in ' + path)
  return text
}

export function skillVersion(text) {
  const header = text.split('\n---\n')[0]
  const versions = [...header.matchAll(/^  version: "([^"]+)"$/gm)]
  assert(header.startsWith('---\n') && header.includes('\nmetadata:\n') && versions.length === 1, 'Invalid skill metadata')
  const version = versions[0][1]
  assert(semver.valid(version) === version && !semver.prerelease(version), 'Expected stable SemVer')
  return version
}

export function releaseNotes(version, changelog = readPublicFile('CHANGELOG.md')) {
  const first = changelog.split(/^## /m).slice(1)
  assert.equal(first[0]?.trim(), '[Unreleased]', 'Move pending notes into the release section')
  assert(first[1]?.startsWith('[' + version + '] - '), 'Changelog version mismatch')
  const notes = first[1].split('\n').slice(1).join('\n').trim()
  assert(/^- \S/m.test(notes), 'Missing release notes')
  return notes
}

function collect(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = directory + '/' + entry.name
    assert(entry.isFile() || entry.isDirectory(), 'Unsupported entry in skills')
    return entry.isDirectory() ? collect(path) : path
  })
}

export function packageSkills(version, verify = false) {
  assert(lstatSync('skills').isDirectory())
  assert.deepEqual(collect('skills').sort(), paths, 'Review the skill file allowlist')
  const data = {}
  for (const path of paths) {
    const text = readPublicFile(path)
    if (manifests.includes(path)) {
      assert.equal(skillVersion(text), version, 'Skill version mismatch')
      assert.equal(text.split('\n')[1], 'name: ' + path.split('/')[1])
    }
    data[path] = Buffer.from(text)
  }
  const name = 'jokills-' + version + '.zip'
  const zip = zipSync(data, { mtime: new Date(2000, 0, 1), level: 9 })
  const sum = createHash('sha256').update(zip).digest('hex') + '  ' + name + '\n'
  const archive = join('dist', name)
  const checksum = join('dist', 'SHA256SUMS')
  if (!verify) {
    mkdirSync('dist', { recursive: true })
    writeFileSync(archive, zip)
    writeFileSync(checksum, sum)
  }
  const bytes = readFileSync(archive)
  assert(bytes.equals(zip), 'ZIP differs from reviewed source')
  assert(readFileSync(checksum, 'utf8') === sum, 'Checksum mismatch')
  const contents = unzipSync(bytes)
  assert.deepEqual(Object.keys(contents).sort(), paths)
  for (const path of paths) assert(data[path].equals(contents[path]), 'Extracted file differs from source')
  return archive
}

if (import.meta.main) {
  const verify = process.argv[2] === '--verify'
  const version = process.argv[verify ? 3 : 2] ?? skillVersion(readPublicFile(manifests[0]))
  console.log(packageSkills(version, verify))
}
