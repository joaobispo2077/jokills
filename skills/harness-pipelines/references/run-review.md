# Harness run review

Use this form locally. Replace each placeholder with verified evidence from the intended run. Keep internal identifiers and raw logs in the target project. If sharing a public example, use fictional labels and keep only the outcome, change counts, and next action.

| Check | What to record |
| --- | --- |
| Requested target | Pipeline, revision or artifact, service, environment, and infrastructure target |
| Observed execution | Project, pipeline, execution, stage, and resolved target and revision |
| Diff | Execution and target match, additions, updates, removals, replacements, and evidence gaps |
| Approval | Exact waiting step, reason to proceed or hold, and the applicable authorization |
| Deploy | Deploy step state, observed target and artifact, and rollout or rollback evidence |

**Fictional example.** The intended target is `demo-staging`. The matching diff shows one resource replacement that conflicts with the migration plan. Leave that execution at its approval gate and review a corrected diff. A different execution shows pipeline success with the deploy step skipped. Report the skip and leave deployment to `demo-staging` unverified.

## Offline reviewer

Use `node scripts/review-pipeline-execution.mjs evidence.json` from the skill directory. Keep real evidence files in the approved local working area. Copy only the verified fields from the run and steps. The reviewer reads the file and outputs states, fixed reason codes, and matched diff counts. A processed file exits with code 0. Missing arguments, unreadable or invalid JSON, or an invalid `expected` record exit with code 2.

For a saved mapping, follow the [private preset workflow](discover-pipeline.md). The example below works without a preset.

`expected.target` requires nonempty strings for `execution`, `revision`, and `environment`. Include `account`, `organization`, `project`, `pipeline`, `service`, `infrastructure`, and `attempt` when they are needed to identify the target or distinguish a retry. Record these fields independently on each observed target. `expected.gate`, `expected.diff`, and `expected.deploy` are independent stage and step selectors, so they can point to different stages. Observed evidence for each selector is optional and must carry its own resolved `target`, `stage`, and `step` to match. The counts in `diff.changes` must all be nonnegative integers.

Normalize status from observed steps. Use `waiting` for a pending gate, `completed` for a completed diff, `succeeded` for a successful deploy step, and `skipped` for a skipped deploy step. Other states cannot establish a waiting gate, completed diff, or verified deploy. The whole pipeline status has no effect on deployment verification.

`ready-for-human-review` means that the waiting gate and completed diff match and the diff records no removals or replacements. Follow the usual review and authorization steps before acting. A `verified` deploy means the exact deploy step succeeded for the recorded target and revision. Check rollout health separately.

### Synthetic input

```json
{
  "expected": {
    "target": {"execution": "demo-run-1", "revision": "demo-build-1", "environment": "demo-staging"},
    "gate": {"stage": "review", "step": "approval"},
    "diff": {"stage": "plan", "step": "diff"},
    "deploy": {"stage": "release", "step": "deploy"}
  },
  "gate": {
    "target": {"execution": "demo-run-1", "revision": "demo-build-1", "environment": "demo-staging"},
    "stage": "review",
    "step": "approval",
    "status": "waiting"
  },
  "diff": {
    "target": {"execution": "demo-run-1", "revision": "demo-build-1", "environment": "demo-staging"},
    "stage": "plan",
    "step": "diff",
    "status": "completed",
    "changes": {"additions": 0, "updates": 0, "removals": 0, "replacements": 1}
  }
}
```

The gate is `hold` because of the replacement. Deployment is `unverified` because the input has no deploy step evidence.
