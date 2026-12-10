# Commit and release example

This example uses a fictional CSV export feature. Each group includes the files needed to verify or revert the corresponding behavior.

| Group | Files | Proposed subject |
| --- | --- | --- |
| Preserve CSV headers when no rows match | `src/export.js`, `test/export.test.js` | `fix(export): retain headers for empty results` |
| Explain existing filter controls | `docs/export.md` | `docs(export): explain how to choose rows` |

## Draft changelog

```markdown
## [Unreleased]

### Fixed

- Empty CSV exports now include column headers.
```

If the previous release was `1.4.0` and the repository follows SemVer, recommend `1.4.1` for the compatible fix. Confirm the actual release commit after any merge or squash before proposing the tag.
