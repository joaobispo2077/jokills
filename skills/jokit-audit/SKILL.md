---
name: jokit-audit
description: Audit an implemented feature against its agreed spec, plan, and tasks. Use after implementation or before review when someone asks what matches the requirements, where the code diverges, or what still needs verification.
metadata:
  author: joaobispo2077
  author-url: https://github.com/joaobispo2077
  version: "1.0.0"
---

# Jokit Audit

Review the requested implementation and report the evidence. Leave code and planning artifacts as they are. Return the report in the chat unless the user requests a file. Get authorization before posting it externally.

## Scope and evidence

1. Identify the feature and the change under review. Prefer the user's spec path or range. Otherwise check Spec Kit's current feature selection, when available, and look for the relevant feature documents and diff. If multiple features match, ask which one to review. If an artifact is missing, state what you can still audit and which conclusions it limits.
2. Read the applicable requirements and acceptance scenarios in `spec.md`. Use `plan.md`, `tasks.md`, and the project constitution when present to identify agreed technical constraints and required checks. Flag conflicts between artifacts for a decision. A checked task is a progress signal, so trace its behavior to implementation evidence.
3. Follow each in-scope requirement to the affected code and tests. Run relevant, permitted checks when feasible. State whether each conclusion comes from a test run or static inspection. Report skipped, blocked, or inconclusive checks as evidence gaps. A passing test supports the behavior it actually exercises.
4. Classify each in-scope requirement or constraint as **Met**, **Gap**, or **Unverified**. Use **Gap** for a confirmed mismatch, including a partially implemented requirement. Use **Unverified** when evidence is missing or the expected behavior needs a decision. If the code and the spec differ, identify the mismatch and say whether the evidence supports a code correction, a documentation correction, or a decision from the owner.

## Classify and number findings

| Severity | Use when |
| --- | --- |
| 🔴 **CRITICAL** | The defect breaks core behavior, poses a demonstrated serious risk, or blocks release. |
| 🟠 **MAJOR** | Required behavior is missing or a logic error has a material impact. |
| 🟡 **MINOR** | A concrete quality or maintainability issue has limited impact and a supported remedy. |
| ⚪ **OUTDATED** | An accepted decision supports the current implementation and the spec needs to catch up. |

Use **Fail** for a confirmed Critical or Major finding. Use **Warnings** for Minor or Outdated findings, missing requirements, or unresolved verification gaps when there are no Critical or Major findings. Use **Pass** when all in-scope requirements have supporting evidence and there are no findings or material verification gaps.

Number findings `#1`, `#2`, and so on, starting with the highest severity. Keep the IDs stable in follow-up reviews. Treat skipped or inconclusive checks as **Unverified** in requirement coverage. A spec mismatch alone does not establish that the spec is outdated.

## Render the audit report

Use these headings, severity icons with text labels, and table columns. Render the report as Markdown directly in the conversation. Replace every placeholder. For each finding, use the same ID in the table, detailed evidence, and actions. Use verified repo-relative locations and the closest spec or plan reference. Quote only the relevant requirement and use a short code excerpt when it adds evidence. Keep private identifiers, credentials, workstation paths, and raw sensitive output out of shareable reports.

See [the rendered example](references/example-report.md) for the full report layout filled in with synthetic findings.

```markdown
# Audit Report for <feature name>

**Task ID** `<task-id>` · **Status** <Pass / Fail / Warnings>

## Executive Summary

<Two or three sentences on the scope, main result, and evidence limits.>

**Quick Stats**

| 🔴 Critical | 🟠 Major | 🟡 Minor | ⚪ Outdated |
| :---: | :---: | :---: | :---: |
| <count> | <count> | <count> | <count> |

## 🔍 Review Comments

| ID | Severity | Location | Issue |
| :---: | :---: | --- | --- |
| #1 | <icon and label> | `<file>:<line>` | <short, concrete issue> |

## Detailed Findings

### #1 · <severity> · <finding title>

- **Location** `<file>:<line>`
- **Requirement** <requirement ID, spec or plan reference, and expected behavior>
- **Observed** <what the code does, with relevant code or test evidence>
- **Impact** <who or what is affected>
- **Fix** <smallest concrete corrective action>

## Requirement Coverage

| Requirement | Result | Evidence or next check |
| --- | --- | --- |
| <ID and requirement> | <Met / Gap / Unverified> | <test result, static evidence, or missing check> |

## 🛠️ Recommended Actions

- `Fix #1` (<one specific correction>)
- `Fix all critical` (when there are confirmed Critical findings)
- `Mark #N as outdated` (when the accepted behavior supports a spec correction)

> 📋 **Audit Report Ready**
>
> **Summary** 🔴 <count> Critical · 🟠 <count> Major · 🟡 <count> Minor · ⚪ <count> Outdated
>
> **Next action** <the most useful applicable follow-up command or verification step>
```

Repeat the detail block for each finding. With zero findings, show that explicitly under Review Comments and omit the detail blocks. List which checks ran and which are outstanding in Requirement Coverage. Show only actionable follow-up commands for the report. When a user requests a fix, apply the selected change, verify it, and report remaining items by ID. For an outdated spec, confirm the accepted behavior before updating the requirement.

## Credits

Created for Jokills by [@joaobispo2077](https://github.com/joaobispo2077). The audit uses [GitHub Spec Kit](https://github.com/github/spec-kit) artifacts and takes presentation inspiration from [Aris’s `/audit` command](https://github.com/madebyaris/spec-kit-command-cursor/blob/main/.cursor/commands/audit.md#phase-4-generate-report).
