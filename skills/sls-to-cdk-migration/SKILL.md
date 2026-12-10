---
name: sls-to-cdk-migration
description: Plan, implement, or audit an in-place migration from Serverless Framework to AWS CDK while preserving the existing CloudFormation stack, resource identities, and external contracts.
metadata:
  author: joaobispo2077
  author-url: https://github.com/joaobispo2077
  version: "1.0.0"
---

# Serverless to CDK Migration

The target is to update an existing CloudFormation stack in place. If the work needs to move a resource to another stack or bring an unmanaged resource under CloudFormation, define that as a separate resource migration and verify its procedure independently.

Use the [migration review worksheet](references/migration-review.md) for the ownership ledger and deployment evidence. Its optional offline helper compares resource definitions and contracts in two CloudFormation JSON templates and prints aggregate counts.

## Establish the baseline and ownership

1. Identify each intended deployment target and the existing stack. Compare the deployed template and resource inventory with the Serverless configuration, including parameters, nested stacks, exports, and resources owned elsewhere. Keep real stack exports and resource identifiers in the approved local working area.
2. Build an ownership ledger keyed by logical ID for each target. Record the resource type, verified owner, planned action, and evidence. Classify each resource as **adopt in place**, **reference external**, **create**, or **retire**. An API shared across stacks can contain resources with different owners. Resolve ownership from stack evidence before generating changes.
3. Flag missing baseline data, ambiguous ownership, and proposed removals or replacements. Identify the rollback path and check any dependencies on outputs, names, or endpoint behavior. Resolve these findings before calling the migration ready.

## Preserve identity in the synthesized template

- Adopt resources into the same stack, account, and region. Retain existing logical IDs, resource types, and properties that determine physical identity or replacement behavior. Preserve existing names, parameters, outputs, and exports that callers rely on.
- Use `CfnInclude` with logical IDs preserved, or compatible L1 constructs with explicit logical IDs where needed. Read the synthesized template to confirm the result. A matching physical name alone cannot establish that an existing resource will be updated in place.
- Reference externally owned resources through verified identifiers or exports. For example, a fictional `SharedApi` owned elsewhere can be referenced while the existing stack retains ownership of its own API integration. Confirm the intended boundary before creating, modifying, or retiring either resource.

## Verify the migration

1. Compare the synthesized template with the deployed baseline for each target. Check logical IDs, resource types, replacement-sensitive properties, policies, parameters, and external contracts. Reconcile each difference against the ownership ledger.
2. Review an authorized CloudFormation change set for the intended stack and target. Check type, replacement behavior, removals, and additions. Any replacement of an adopt-in-place resource, any unplanned removal or replacement, and any unresolved conditional replacement block readiness. Check nested stack changes separately when applicable.
3. Keep implementation review and deployment verification distinct. Record the outcome of baseline comparison and diff review. After an authorized deployment, confirm the correct target, individual deploy-step result, retained physical identities, and relevant smoke checks. An unavailable check remains unverified.

Use synthetic rows in any public example. For instance, an owned `WorkQueue` can be adopted under the same logical ID, while a separate stack's `SharedApi` is referenced. Keep raw templates, stack metadata, diffs, and deployment logs outside public artifacts.

[CDK template inclusion](https://docs.aws.amazon.com/cdk/v2/guide/use-cfn-template.html) · [CloudFormation change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html)
