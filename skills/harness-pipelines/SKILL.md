---
name: harness-pipelines
description: Explore a Harness pipeline, create a private review preset, or review a run, diff, approval, or deployment. Use for target checks, waiting gates, failed runs, or confirmation that a deploy step ran.
metadata:
  author: joaobispo2077
  author-url: https://github.com/joaobispo2077
  version: "1.1.0"
---

# Harness Pipelines

Use the target repository's configured Harness UI, API client, or approved tooling. Start with read-only inspection. Keep pipeline configuration changes outside the scope of a run review.

For first-time setup, follow [Discover a pipeline](references/discover-pipeline.md). Map the user's own target and steps, confirm the selection, and build a private local preset on request. Recheck the mapping before reuse. A preset carries no run evidence or permission to act.

Use the [run review form](references/run-review.md) to record evidence for a deployment or approval decision. For an infrastructure run with evidence in a local JSON file, the [offline reviewer](scripts/review-pipeline-execution.mjs) checks the target and step matches and returns a summary without including internal identifiers. Read the form for the input format and example.

## Establish the run and target

- For an existing run, identify its project, pipeline, execution, and relevant stage. For a proposed launch, identify the intended revision, service, environment, infrastructure target, and non-secret runtime inputs. Resolve dynamic selections using the run or trigger configuration. If several executions match, use the execution tied to the intended revision and target.
- For a failure, find the first relevant unsuccessful step and the stages that followed it. Distinguish failed, skipped, waiting, rolled back, and executed stages. Use the step's evidence to explain what happened and what a retry would repeat.

## Review the gate and diff

- Match the waiting approval to the exact execution, stage, step, artifact or revision, and environment in the applicable target scope. Recheck that the step is still waiting when acting on a decision. Resolve any mismatch before proceeding.
- For an infrastructure deployment, read the completed diff for that execution and target. Summarize additions, updates, removals, replacements, and unresolved risks. If the diff is missing, stale, or ambiguous, report that the gate is awaiting evidence. For a retry, obtain the diff applicable to the retry's inputs.
- Present the target, observed evidence, and proposed action. Launch, retry, approve, reject, or abort only when the user has authorized that specific operation and target and Harness allows it. Apply the pipeline's approval rules at each gate.

## Verify the outcome

Report the deploy step's status and the actual target and artifact from that step. Confirm rollout, health, or rollback with the project's available checks. A successful pipeline can contain a skipped deploy step. Report the target as unverified if deployment evidence is missing.

Keep raw logs and internal identifiers out of shared reports. Share an allowlisted summary of the stage, step, state, change counts, and next action. A fictional staging run with a replacement that violates its deployment plan stays at the approval gate while the plan or change is corrected.

[Harness stages](https://developer.harness.io/docs/platform/pipelines/add-a-stage/) · [Execution troubleshooting](https://developer.harness.io/docs/platform/pipelines/troubleshoot-pipeline-executions/)
