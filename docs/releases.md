# Releasing Jokills

All four skills share one version. Each release uses the same number in the four `SKILL.md` files, the changelog, the Git tag, and `jokills-X.Y.Z.zip`. Only the selected skill folders go into the ZIP. The repository also contains prompts, development tools, and documentation.

## Pick the version

The [commit analyzer](https://github.com/semantic-release/commit-analyzer) selects the highest applicable change since the latest reachable stable `vX.Y.Z` tag.

| Commit | Result from `1.0.0` |
| --- | --- |
| `docs: clarify setup` or `ci: check the bundle` alone | No release |
| `fix(audit): preserve finding order` or `perf: reduce memory use` | `1.0.1` |
| `feat(harness): support private presets` | `1.1.0` |
| A commit with a `BREAKING CHANGE: remove the previous command` footer | `2.0.0` |

Separate the footer from the body with a blank line. Keep the footer when squashing. The configured parser uses the footer for a breaking change. Use a conventional subject without an exclamation mark.

## Prepare locally

Start with full Git history and tags, Node.js 24.10 or later, and the committed lockfile. The first release uses the existing `v1.0.0` tag as its baseline. Make sure that tag is on the remote before the first CI run. If a tag is missing, fetch the original tag and verify its commit.

1. Record user-facing changes under `## [Unreleased]` in `CHANGELOG.md` and commit the reviewed work. Use `npm ci --ignore-scripts` to install the release tools.
2. Run `npm run release:plan`. It reads committed changes locally without contacting GitHub. Staged and unstaged edits are excluded.
3. From a clean working tree, run `npm run release:prepare`. It moves the pending notes into a dated section and updates the four skill versions together. It leaves staging, commits, tags, and publication to separate steps.
4. Run `npm run check`. Review the version changes and release notes, inspect the ZIP under `dist/`, and scan the exact outgoing files and Git metadata for private data. Review any change to the file list in `scripts/package.mjs`. Never include presets, local evidence, or machine settings.
5. Commit the reviewed version changes as `chore(release): prepare vX.Y.Z`. Merge into `main` with the feature or fix commits preserved. If a squash changes the commit range, check the version again.

## Publish a checked commit

After approval, promote the tested commit from `main` to `release` by fast-forward. A push to `main` or a pull request runs checks only. A push to `release` runs the same checks, confirms the commit is on `main` and still at the release tip, then runs a [semantic-release dry run](https://semantic-release.org/usage/configuration/).

When a release is due, CI checks the prepared version and changelog, builds the archive, runs tests, and checks the digest. Before tagging, the publisher rechecks the version, commit, archive bytes, and checksum. The [GitHub release](https://github.com/semantic-release/github) contains the reviewed changelog section, the ZIP, and `SHA256SUMS`. No npm package is published.

Download both assets into an empty directory. Run `sha256sum -c SHA256SUMS` or compare the hash from `Get-FileHash -Algorithm SHA256` with the checksum file. Extract the ZIP and follow the [folder installation instructions](install-skills.md#install-by-copying-folders).
