# Group a mixed working tree

## Prompt for an approval checkpoint

> Stage all in-scope changes by **logical scope**. Never bundle unrelated work into one large commit. Keep each commit atomic and reversible. Separate refactors, features, tests, and infrastructure. Split mixed files by hunk.
>
> Prefer documentation, test infrastructure, tests, production code, infrastructure, then cleanup. Explain any dependency that changes this order. Use Conventional Commits.
>
> Before committing, show the staged group and the remaining proposed groups. List the files or hunks, explain why each group belongs together, propose a subject for each, and wait for my approval.
>
> After approval, verify and commit one group at a time. Report the resulting commits and remaining changes, then continue with the next requested task.

## Example 1. Prepare a photo gallery for larger uploads

Only the first row is staged. The remaining rows describe the plan. Tests in row 3 cover existing behavior and can pass before the refactor.

| Order | Files or hunks | Why this stands alone | Proposed subject |
| --- | --- | --- | --- |
| 1 | `docs/uploads.md` | Records the current size limit and retry behavior | `docs(uploads): describe existing upload limits` |
| 2 | `jest.config.js`, test dependencies in `package.json` and the matching lockfile changes | Makes the runner available to all suites | `build(jest): configure SWC for tests` |
| 3 | `test/images.test.ts` | Pins current behavior for rotated photos | `test(images): cover portrait orientation` |
| 4 | Conversion helpers in `src/images.ts` and `src/orientation.ts` | Moves existing logic without changing output | `refactor(images): extract orientation handling` |
| 5 | `infra/preview-worker.yaml` | Changes only the preview worker's memory limit | `build(previews): raise worker memory limit` |
| 6 | Unused dependency hunks in `package.json` and the lockfile | Removes a library after its last use is gone | `chore(deps): remove unused image parser` |

Rows 2 and 6 touch the same files. Stage the manifest hunks separately and verify that each lockfile matches that commit's manifest. If generated changes overlap, regenerate from each intended manifest in an isolated checkout.

## Example 2. Split a feature from an unrelated fix

A calendar grid contains two edits. One restores keyboard focus after closing a dialog. The other adds a week-number column. A reviewer should be able to revert the column and keep the focus fix.

| Scope | Selection | Proposed subject |
| --- | --- | --- |
| Keyboard navigation | Dialog close handler in `Calendar.tsx` | `fix(calendar): restore focus after closing the date picker` |
| Week numbers | Column rendering in `Calendar.tsx` and its styles in `calendar.css` | `feat(calendar): show week numbers in the month grid` |
| Browser checks | Week-boundary cases in `calendar.spec.ts` | `test(calendar): check week numbers across year boundaries` |

Here the browser checks exercise a new column. Place them after the feature if every commit must pass. Verify the focused cases locally before proposing the sequence.

## Example 3. Keep a release note useful

For a fix that restores saved filters after reload, propose `fix(search): restore saved filters on reload`. Under `Unreleased` and `Fixed`, write “Reloading search results now keeps your saved filters.” Leave the test runner change and the internal refactor out of that note.
