import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { analyzeCommits } from '@semantic-release/commit-analyzer'
import semver from 'semver'
import { manifests, readPublicFile, releaseNotes, skillVersion } from './package.mjs'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trimEnd()

export function checkSubject(subject) {
  assert(/^(build|chore|ci|docs|feat|fix|perf|refactor|revert|style|test)(\([^()\r\n]+\))?: \S[^\r\n]*$/.test(subject),
    'Use type(scope): summary and a BREAKING CHANGE footer for incompatible changes')
}

export async function nextVersion(base, commits) {
  const included = commits.filter(({ message }) => !/\[skip\s+release]|\[release\s+skip]/i.test(message))
  const type = await analyzeCommits({}, { commits: included, cwd: process.cwd(), logger: { log() {} } })
  return type ? semver.inc(base, type) : null
}

export function prepareFiles(base, next, date) {
  const changes = new Map()
  for (const path of manifests) {
    const text = readPublicFile(path)
    assert.equal(skillVersion(text), base, 'Unexpected starting version in ' + path)
    changes.set(path, text.replace('\n  version: "' + base + '"', '\n  version: "' + next + '"'))
  }
  const log = readPublicFile('CHANGELOG.md')
  assert.equal(log.split(/^## /m)[2]?.split(' - ')[0], '[' + base + ']', 'Changelog baseline mismatch')
  const updated = log.replace(/^## \[Unreleased\]$/m, '$&\n\n## [' + next + '] - ' + date)
  releaseNotes(next, updated)
  changes.set('CHANGELOG.md', updated)
  return changes
}

if (import.meta.main) {
  const mode = process.argv[2]
  assert([undefined, '--write', '--check'].includes(mode))
  const tag = git('tag', '--merged', 'HEAD', '--list', 'v*').split('\n')
    .filter(value => /^v\d+\.\d+\.\d+$/.test(value) && semver.valid(value)).sort(semver.rcompare)[0]
  assert(tag, 'Fetch the existing v1.0.0 baseline tag and full history before planning a release')
  const log = git('log', '-z', '--format=%H%x00%P%x00%B', tag + '..HEAD')
  const fields = log ? log.split('\0') : []
  const commits = []
  for (let i = 0; i < fields.length - 1; i += 3) {
    const message = fields[i + 2].trimEnd()
    if (!fields[i + 1].includes(' ')) checkSubject(message.split('\n')[0])
    commits.push({ hash: fields[i], message })
  }
  if (mode === '--check' && process.env.PR_TITLE) checkSubject(process.env.PR_TITLE)
  const base = tag.slice(1)
  const next = await nextVersion(base, commits)
  console.log(tag + (next ? ' -> v' + next : ' (no release)'))
  if (mode === '--write' && next) {
    assert(!git('status', '--porcelain'), 'Commit reviewed changes and release notes before preparation')
    const updates = prepareFiles(base, next, new Date().toISOString().slice(0, 10))
    for (const [file, text] of updates) writeFileSync(file, text)
    console.log('Review CHANGELOG.md and all four skill versions before committing.')
  }
}
