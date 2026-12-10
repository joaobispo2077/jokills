# Migration review worksheet

Record one ledger per target. The entries below are fictional. Keep deployed templates and evidence containing actual resource identifiers local.

| Logical ID | Type | Ownership | Action | Evidence to collect |
| --- | --- | --- | --- | --- |
| `WorkQueue` | `AWS::SQS::Queue` | Existing stack | Adopt in place | Same logical ID and type, change set shows no replacement, and physical identity is retained after deployment |
| `SharedApi` | `AWS::ApiGateway::RestApi` | Separate stack | Reference external | Verified owner and export contract, with no mutation of the external API |

## Compare templates offline

In the command below, replace `<skill-dir>` with the installed `sls-to-cdk-migration` folder. The inputs are JSON templates from the same deployment target. Use the deployed baseline and the synthesized template for that stack.

```sh
node "<skill-dir>/scripts/compare-templates.mjs" baseline.json synthesized.json
```

The helper compares logical IDs and complete definitions within `Resources`, `Parameters`, and `Outputs` at the template root. It prints counts without file paths, logical IDs, or values. `resourceTypeChanges` is a subset of changed resources. Exit `0` means those sections match. Exit `1` means there are differences to review. Exit `2` means an input or invocation is invalid. JSON object key order is ignored, while array order is preserved.

Use the ownership ledger and an approved change set to decide whether differences are acceptable. Review transforms, nested templates, and other template sections separately as applicable. The counts cannot establish replacement behavior or deployment readiness.

## Record the decision

1. Record the baseline and candidate for the exact target.
2. Reconcile each resource and external contract difference with the ledger.
3. Inspect the change set for that target. Flag any replacement of an adopt-in-place resource and any unplanned removal or unresolved conditional replacement.
4. After an authorized deployment, record the actual deploy-step result, verified installed artifact, retained identities, and smoke checks. Keep evidence gaps visible in the final result.
