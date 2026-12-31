---
name: commit-changelog
description: Plan atomic Conventional Commits, draft a user-facing changelog, or propose a release version. Use to group a working tree, update release notes, or decide which changes belong in a release.
metadata:
  author: joaobispo2077
  author-url: https://github.com/joaobispo2077
  version: "1.1.0"
---

# Commit Changelog

Use the repository's commit, changelog, and release conventions. The three modes are commit planning, changelog, and release planning. When the request is open-ended, prepare the relevant drafts and describe what still needs a decision before changing Git state.

Use the [staging examples](references/logical-commit-groups.md) for a mixed working tree or an approval checkpoint. Use the [release example](references/commit-release-example.md) to turn a fix into a changelog entry and version proposal.

## Commit planning

- Inspect the current branch, staged and unstaged diffs, and recent commit subjects. Identify unrelated work and preserve existing staging unless the user authorizes regrouping. Keep the current branch unless the user explicitly requests a branch change.
- Group by functional responsibility. Separate documentation, test setup, tests, features, refactors, infrastructure, and cleanup when each can stand alone. Keep required dependencies together. When a file spans groups, identify the exact hunks and verify the staged diff before each commit.
- Propose each group's files or hunks, its intent, and a Conventional Commit subject such as `fix(export): preserve headers for empty results`. Follow project conventions for scopes, breaking-change notices, and trailers. Exclude confidential material from commit content and metadata.
- If the user requests commits, verify the index contains only the intended group before each commit. If unrelated changes are already staged, resolve how to preserve that staging before committing. Confirm the resulting commits and remaining changes. Keep pushes, tags, and history rewrites within the user's explicit authorization.

## Changelog

Use the correct release base and check both the commits and the resulting diff. Write one entry per user-visible outcome, group entries under the project's existing headings, and preserve published entries. For a Keep a Changelog file, start with `Unreleased` and use the headings that apply. Leave internal changes out of the release notes unless they change what a reader needs to know.

## Release planning

Apply the repository's versioning policy to the published behavior. Under SemVer, a breaking public change calls for a major bump, backward-compatible functionality for a minor bump, and backward-compatible fixes for a patch bump. Flag unclear compatibility or project-specific versioning rules before recommending a version. Recommend the version, release scope, and exact commit to tag. Use the commit that will actually ship when the release follows a merge or squash.
