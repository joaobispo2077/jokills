# Migration review worksheet

Record one ledger per target. In this fictional gallery, the existing stack owns the thumbnails. A separate stack owns the original photos. Keep deployed templates and evidence containing actual resource identifiers local.

| Logical ID | Type | Ownership | Action | Evidence to collect |
| --- | --- | --- | --- | --- |
| `Thumbnails` | `AWS::S3::Bucket` | Gallery stack | Adopt in place | Preserve the logical ID and output, then check the change set and physical identity |
| `PhotoArchive` | `AWS::S3::Bucket` | Archive stack | Reference external | Confirm the owner and that the gallery still receives the bucket name through `ArchiveName` |

## Compare templates offline

Save these two synthetic files in a scratch directory. The candidate changes the bucket's logical ID and updates its output to match. Both templates have one bucket.

**`gallery-baseline.json`**

```json
{
  "Parameters": { "ArchiveName": { "Type": "String" } },
  "Resources": { "Thumbnails": { "Type": "AWS::S3::Bucket" } },
  "Outputs": { "PreviewBucket": { "Value": { "Ref": "Thumbnails" } } }
}
```

**`gallery-candidate.json`**

```json
{
  "Parameters": { "ArchiveName": { "Type": "String" } },
  "Resources": { "GalleryPreviews": { "Type": "AWS::S3::Bucket" } },
  "Outputs": { "PreviewBucket": { "Value": { "Ref": "GalleryPreviews" } } }
}
```

Replace `<skill-dir>` with the installed `sls-to-cdk-migration` directory.

```sh
node "<skill-dir>/scripts/compare-cloudformation-templates.mjs" gallery-baseline.json gallery-candidate.json
```

Expect `review` and exit code `1`. The helper counts one removed resource, one added resource, one changed output, and one retained parameter. Hold the migration. Restore `Thumbnails` as the logical ID and update the `Ref` in the candidate. Rerun to get `match` and exit code `0`. For a real review, compare the deployed and synthesized templates for the same target.

The helper compares logical IDs and complete definitions within `Resources`, `Parameters`, and `Outputs` at the template root. It prints counts without file paths, logical IDs, or values. `resourceTypeChanges` is a subset of changed resources. Exit `0` means those sections match. Exit `1` means there are differences to review. Exit `2` means an input or invocation is invalid. JSON object key order is ignored, while array order is preserved.

Use the ownership ledger and an approved change set to decide whether differences are acceptable. Review transforms, nested templates, and other template sections separately as applicable. The counts cannot establish replacement behavior or deployment readiness.

## Record the decision

1. Record the baseline and candidate for the exact target.
2. Reconcile each resource and external contract difference with the ledger.
3. Inspect the change set for that target. Flag any replacement of an adopt-in-place resource and any unplanned removal or unresolved conditional replacement.
4. After an authorized deployment, record the actual deploy-step result, verified installed artifact, retained identities, and smoke checks. Keep evidence gaps visible in the final result.
