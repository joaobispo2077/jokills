# Changelog

## [Unreleased]

## [1.1.0] - 2026-12-10

### Added

- Check an agent's six basic tools with the [Zero Kit prompt](prompts/zero-kit.md).
- Explore a Harness pipeline and create a private review preset for one deployment target.
- Plan separate commits for mixed changes with examples of hunk selection, approval, and commit order.
- Prepare all four skills at one semantic version and verify the release ZIP with `SHA256SUMS`.

### Changed

- Run Harness reviews with `review-pipeline-execution.mjs` and compare CloudFormation templates with `compare-cloudformation-templates.mjs`. The migration worksheet now includes a runnable gallery example that catches a renamed bucket.

## [1.0.0] - 2026-12-10

### Added

- Audit implementations against their specs with Jokit Audit's color-coded findings, requirement coverage, and follow-up actions.
- Match Harness approval gates and diffs to the intended run, then verify the actual deploy step with a local helper.
- Plan in-place Serverless to CDK migrations with an ownership worksheet and an offline CloudFormation template comparator.
- Use Commit Changelog to group changes into atomic commits and draft user-facing release notes.
- Install all four skills with their scripts, templates, and examples in Claude Code, Codex, and Cursor.
- Compare spec frameworks and agent tools using concrete scenarios and workflow trade-offs.
