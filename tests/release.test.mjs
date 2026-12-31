import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { appendFileSync, cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test from 'node:test'
import { unzipSync } from 'fflate'
import { checkSubject, nextVersion } from '../scripts/version.mjs'
import { manifests, releaseNotes, skillVersion } from '../scripts/package.mjs'

test('Conventional Commits select the highest release type', async () => {
  for (const [message, version] of [
    ['docs: describe inputs', null],
    ['ci: check skills', null],
    ['feat: preview support [skip release]', null],
    ['fix(audit): preserve finding order', '1.0.1'],
    ['perf: reduce memory use', '1.0.1'],
    ['feat(harness): support private presets', '1.1.0'],
    ['refactor: remove a command\n\nBREAKING CHANGE: remove the previous command', '2.0.0'],
  ]) {
    checkSubject(message.split('\n')[0])
    assert.equal(await nextVersion('1.0.0', [{ message }]), version)
  }
  assert.equal(await nextVersion('1.0.0', [{ message: 'fix: handle retries' }, { message: 'feat: read presets' }]), '1.1.0')
  assert.throws(() => checkSubject('unscoped change'))
  assert.throws(() => checkSubject('feat!: remove command'))
})

test('release notes exclude history and require a reviewed section', () => {
  const example = '# Changelog\n\n## [Unreleased]\n\n## [1.1.0] - 2026-01-01\n\n- New feature\n\n## [1.0.0] - 2025-12-01\n\n- Old\n'
  assert.equal(releaseNotes('1.1.0', example), '- New feature')
  assert.throws(() => releaseNotes('1.0.0', example))
  assert.throws(() => releaseNotes('1.1.0', example.replace('[Unreleased]', '[Unreleased]\n- Pending')))
})

test('prepare and verify a release in an isolated Git repository', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'jokills-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.invalid',
    '-c', 'commit.gpgsign=false', '-c', 'tag.gpgsign=false', ...args], { cwd, stdio: 'pipe' })
  const run = (script, ...args) => execFileSync(process.execPath, [resolve('scripts/' + script + '.mjs'), ...args],
    { cwd, stdio: 'pipe', encoding: 'utf8' })
  cpSync('skills', join(cwd, 'skills'), { recursive: true })
  for (const file of manifests) {
    const path = join(cwd, file)
    const text = readFileSync(path, 'utf8')
    writeFileSync(path, text.replace('version: "' + skillVersion(text) + '"', 'version: "1.0.0"'))
  }
  const changelog = join(cwd, 'CHANGELOG.md')
  writeFileSync(changelog, '# Changelog\n\n## [Unreleased]\n\n## [1.0.0] - 2025-12-01\n\n- Initial release\n')
  git('init', '-b', 'main')
  git('add', '.')
  git('commit', '-m', 'chore: first version')
  git('tag', 'v1.0.0')
  assert.match(run('version'), /no release/)
  const log = readFileSync(changelog, 'utf8').replace('[Unreleased]', '[Unreleased]\n\n### Added\n\n- New feature')
  writeFileSync(changelog, log)
  git('add', 'CHANGELOG.md')
  git('commit', '-m', 'feat(harness): support local presets')
  assert.match(run('version'), /v1\.0\.0 -> v1\.1\.0/)
  assert.equal(readFileSync(changelog, 'utf8'), log)
  assert.throws(() => run('package', '1.1.0'))
  run('version', '--write')
  assert.equal(releaseNotes('1.1.0', readFileSync(changelog, 'utf8')), '### Added\n\n- New feature')
  assert.throws(() => run('version', '--write'))
  run('package', '1.1.0')
  const archive = join(cwd, 'dist', 'jokills-1.1.0.zip')
  const bytes = readFileSync(archive)
  const files = unzipSync(bytes)
  for (const path of manifests) assert.equal(skillVersion(Buffer.from(files[path]).toString()), '1.1.0')
  assert.equal(manifests.length, 4)
  run('package', '1.1.0')
  assert(readFileSync(archive).equals(bytes))
  run('package', '--verify', '1.1.0')
  appendFileSync(archive, 'unexpected bytes')
  assert.throws(() => run('package', '--verify', '1.1.0'))
  writeFileSync(join(cwd, 'skills', 'harness-pipelines', 'local.json'), '{}')
  assert.throws(() => run('package', '1.1.0'))
})
