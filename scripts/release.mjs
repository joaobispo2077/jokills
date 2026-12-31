import assert from 'node:assert/strict'
import { appendFileSync } from 'node:fs'
import semanticRelease from 'semantic-release'
import { packageSkills, releaseNotes } from './package.mjs'

const { GITHUB_EVENT_NAME, GITHUB_REF, GITHUB_SHA, GITHUB_OUTPUT, VERSION } = process.env
assert.equal(GITHUB_EVENT_NAME, 'push')
assert.equal(GITHUB_REF, 'refs/heads/release')
const mode = process.argv[2]
assert(['--dry-run', '--publish'].includes(mode))
const dryRun = mode === '--dry-run'

const result = await semanticRelease({
  branches: ['release'],
  dryRun,
  plugins: [
    '@semantic-release/commit-analyzer',
    {
      verifyRelease(_, { lastRelease, nextRelease }) {
        assert(lastRelease.version, 'Missing existing Jokills baseline tag')
        assert.equal(nextRelease.gitHead, GITHUB_SHA, 'Release commit changed')
        if (!dryRun) {
          assert.equal(nextRelease.version, VERSION, 'Version changed after dry run')
          packageSkills(VERSION, true)
        }
      },
      generateNotes(_, { nextRelease }) {
        const root = 'https://github.com/' + process.env.GITHUB_REPOSITORY + '/blob/' + nextRelease.gitTag + '/'
        return releaseNotes(nextRelease.version).replace(/\]\((?=(?:prompts|skills|docs)\/)/g, '](' + root)
      },
    },
    ['@semantic-release/github', {
      assets: dryRun ? [] : ['dist/jokills-' + VERSION + '.zip', 'dist/SHA256SUMS'],
      successCommentCondition: false,
      failCommentCondition: false,
      releasedLabels: false,
    }],
  ],
})
const version = result?.nextRelease?.version
if (dryRun && version) appendFileSync(GITHUB_OUTPUT, 'version=' + version + '\n')
if (!dryRun) assert(version && version === VERSION, 'No matching release published')
