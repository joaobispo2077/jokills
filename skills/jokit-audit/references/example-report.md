# Audit Report for CSV export

Fictional example.

**Task ID** `csv-export` · **Status** Fail

## Executive Summary

The export respects the active filter but writes a blank file when no rows match. The size-limit check is still outstanding.

**Quick Stats**

| 🔴 Critical | 🟠 Major | 🟡 Minor | ⚪ Outdated |
| :---: | :---: | :---: | :---: |
| 0 | 1 | 0 | 0 |

## 🔍 Review Comments

| ID | Severity | Location | Issue |
| :---: | :---: | --- | --- |
| #1 | 🟠 MAJOR | `src/csv.js:12` | Empty exports omit the required header. |

## Detailed Findings

**#1 · Major · Empty export omits the header**

- **Location** `src/csv.js:12`
- **Requirement** R2 requires a CSV header even when no rows match.
- **Observed** The empty-result regression test received an empty string.
- **Impact** CSV readers cannot determine the exported columns.
- **Fix** Emit the header for empty results and rerun the regression test.

## Requirement Coverage

| Requirement | Result | Evidence or next check |
| --- | --- | --- |
| R1 · Export respects the active filter | Met | A focused test confirmed that filtered-out rows are omitted. |
| R2 · Empty exports include the header | Gap | The empty-result test reproduced a blank file. |
| R3 · Export succeeds at the supported size limit | Unverified | The size-limit test was unavailable. Run it before relying on this behavior. |

## 🛠️ Recommended Actions

- `Fix #1` preserves the header on empty exports.
- Run the size-limit check once its fixture is available.

> 📋 **Audit Report Ready**
>
> **Summary** 🔴 0 Critical · 🟠 1 Major · 🟡 0 Minor · ⚪ 0 Outdated
>
> **Next action** `Fix #1`
