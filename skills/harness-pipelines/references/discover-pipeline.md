# Discover a pipeline and create a private review preset

> Explore my Harness project in read-only mode. Show me which pipelines deploy the selected service and where each one runs its diff, approval, and deploy steps. Help me choose one target and save a private review preset. Leave Harness unchanged.

## Map one deployment path

1. Use the user's authorized Harness connection. Confirm the account, organization, and project in scope. If access is unavailable, have the user navigate locally and provide only the necessary identifiers. Never ask for a token, full export, or log dump.
2. Inspect the available pipelines for the selected service. In the visual or YAML view, trace each relevant path through its stages and steps. Summarize the choices privately by pipeline, service, environment, infrastructure, diff, approval, and deploy. Indicate any unresolved runtime inputs.
3. Compare the intended path with a recent execution for that target. Confirm the actual stage and step identifiers, including any conditional, repeated, or skipped steps. A display name alone can match multiple branches. Ask the user to choose if several targets fit.
4. Use a preset only for a stable path with a unique selector for each of the three steps. For changing matrix identifiers, missing steps, or unresolved targets, use the [manual review form](run-review.md) and report the gap. Never start a run to populate the form.

See [Harness stage identifiers](https://developer.harness.io/docs/platform/pipelines/add-a-stage/), [runtime values](https://developer.harness.io/docs/platform/variables-and-expressions/add-a-variable/), and [looping strategies](https://developer.harness.io/docs/platform/pipelines/looping-strategies-matrix-repeat-and-parallelism/).

## Save the confirmed selection

Show the proposed mapping privately. Once confirmed, construct a new JSON object from the fields below. Write it to a user-selected private location outside version control and the installed skill. Use one file per target. Avoid overwriting an existing file without permission.

| Key | Required content |
| --- | --- |
| `target` | An object with `account`, `organization`, `project`, `pipeline`, `service`, `environment`, and `infrastructure` |
| `diff` | An object with `stage` and `step` identifying the infrastructure comparison |
| `gate` | An object with `stage` and `step` identifying the approval |
| `deploy` | An object with `stage` and `step` identifying the step that performs deployment |

Use nonempty identifier strings. Exclude credentials, URLs, expressions, logs, run IDs, revisions, results, and approval decisions. This is a local lookup file for the reviewer. Nothing is uploaded to Harness.

Run from the skill directory, replacing the placeholders with private file paths.

```sh
node scripts/review-pipeline-execution.mjs --check-preset "<preset.json>"
```

Exit `0` validates the structure only. Exit `2` means the input or invocation needs correction. Verify the mapping against the current pipeline before reuse.

## Review a new execution

1. Collect fresh [execution evidence](run-review.md). In preset mode, `expected` contains only `target` with the intended `execution`, `revision`, and optional `attempt`. Include the attempt for a retry. The preset supplies the remaining target fields and selectors.
2. For each observed step, independently read its stage, step, status, and **complete** target from that execution. Include the seven preset fields plus the execution, revision, and applicable attempt. Never fill missing observations from the preset. Leave unavailable steps out.
3. Run the reviewer and inspect the returned states. A processed review can exit `0` with a hold or unverified deployment. Resolve mismatches against Harness before considering any action.

```sh
node scripts/review-pipeline-execution.mjs --preset "<preset.json>" "<evidence.json>"
```
