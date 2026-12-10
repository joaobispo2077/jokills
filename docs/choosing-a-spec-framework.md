# Choosing a spec framework

I start with three questions. What does the team need to agree on before coding? Which document should describe current behavior after release? Who will keep it in sync with the code and tests? A spec can guide one change, serve as a maintained behavior reference, or act as the editable source for generated code. Each choice carries a different review and maintenance cost. [Spec lifecycle terminology](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)

| Framework or workflow | Best fit | What reviewers get | Main trade-off |
| --- | --- | --- | --- |
| GitHub Spec Kit | A bounded feature with requirements and constraints that deserve review before implementation | Constitution, feature spec, plan, and tasks | The team chooses which artifacts to maintain after delivery. Extra stages cost time on small changes. |
| OpenSpec | An established product where a proposed change needs to be reviewed against current behavior | Capability specs, proposed requirement changes, and an archived change record | A living baseline takes upkeep. Parallel changes to the same requirement need reconciliation. |
| BMad Method | A product initiative spanning multiple stories and decisions across product, design, and engineering | A ticket hierarchy with stories and supporting product, UX, or architecture documents where needed | Broad phase and role handoffs take coordination. Its direct build workflow is lighter for single-story work. |
| Kiro Specs | A team already working in Kiro that wants guided requirements, design, and task execution | Feature or bugfix specs and an implementation task list | The Markdown is portable. The integrated review and execution workflow runs in Kiro. |
| A focused issue and a test | A small reversible change or a well-understood regression | A concrete acceptance criterion or reproduction, plus evidence from a focused check | A brief issue captures less decision history. Write a fuller spec when behavior or compatibility is unclear. |

## GitHub Spec Kit for a reviewable feature plan

Start with a project constitution for enduring rules. For a feature, capture intended behavior and acceptance scenarios in `spec.md`, the technical approach in `plan.md`, and the work in `tasks.md`. Clarify ambiguous behavior before planning and use the analysis step to catch inconsistencies before implementation. Convergence compares the implementation with the agreed artifacts and identifies remaining work. In Codex, the entry points include `$speckit-specify`, `$speckit-plan`, and `$speckit-tasks`. [Spec Kit workflow reference](https://github.github.com/spec-kit/reference/agentic-sdd.html)

**Example.** Add CSV export to an existing product. Specify which filters and permissions apply, including what happens when the result is empty. Plan the export interface and how it handles large result sets. Break implementation and verification into tasks that another contributor can pick up. Start with the next bounded change in an established repo. After shipping, the team can maintain the working set, keep a living spec for lasting behavior, or retire the feature documents once tests and durable docs capture the intent. [Existing projects](https://github.github.com/spec-kit/how-to/existing-projects.html) · [Spec retention](https://github.github.com/spec-kit/how-to/persisting-specs.html)

## OpenSpec for evolving a behavior contract

Keep current behavior in `openspec/specs/` and candidate changes in `openspec/changes/`. A change can carry a proposal, tasks, a design, and deltas that identify added, modified, or removed requirements. Verify the implementation and sync accepted deltas into the baseline when closing out the change. The next reviewer can start from the current contract and inspect the proposed edits. [OpenSpec concepts](https://github.com/Fission-AI/OpenSpec/blob/main/docs/concepts.md) · [Team workflow](https://github.com/Fission-AI/OpenSpec/blob/main/docs/team-workflow.md)

**Example.** Change the cancellation window for a subscription. Show the rule that changes and cover scenarios for both affected and unaffected subscriptions. Begin with capabilities touched by upcoming work. If two proposals edit the same cancellation rule, reconcile them before closing both changes. Give someone ownership of updating the baseline when the product behavior changes. [OpenSpec team workflow](https://github.com/Fission-AI/OpenSpec/blob/main/docs/team-workflow.md)

## BMad Method for coordinating a product initiative

Use BMad when the team needs to shape work before it can split it into independently deliverable pieces. A story can stand alone or belong to a broader epic and initiative. Add product requirements, UX, and architecture documents when a decision needs to cross those roles. Give implementers a bounded story with acceptance criteria. [BMad planning guide](https://docs.bmad-method.org/plan/plan-the-work/) · [Plan a feature as a team](https://docs.bmad-method.org/scenarios/plan-a-feature-as-a-team/)

**Example.** Plan a product launch that adds onboarding, workspace administration, and reporting. Use the initiative to settle shared rollout and UX decisions, group related changes into epics, and deliver each as reviewable stories. For a one-story change or a narrow repair, use BMad's direct build workflow. [Build a change](https://docs.bmad-method.org/build/build-a-change/)

## Kiro Specs for a guided workflow inside the coding agent

Requirements-First fits work where user-visible behavior needs agreement. Design-First fits changes with hard technical constraints that need to shape the requirements. Quick Spec reduces intermediate review steps when scope is already clear. A Bugfix Spec records the failure, expected behavior, and behavior that must be preserved. [Kiro feature specs](https://kiro.dev/docs/specs/feature-specs/) · [Quick Spec](https://kiro.dev/docs/specs/quick-plan/) · [Bugfix specs](https://kiro.dev/docs/specs/bugfix-specs/)

**Example.** Use Requirements-First for an invitation flow where expiration, permissions, and retries need agreement. Use Design-First for a worker whose throughput and migration constraints determine the design. Use a Bugfix Spec for a retry that duplicates an operation, with tests for the failure and the healthy path. [Kiro Specs](https://kiro.dev/docs/specs/)

## Using the lightest workflow that fits

- **Change a label or fix a known regression.** Use an issue with expected behavior, a reproduction when relevant, and a focused check. Start with a debugging playbook when the cause is unclear. [pstack](https://github.com/backnotprop/pstack)
- **The team disagrees on the domain terms.** Use Matt Pocock’s `grill-with-docs` to settle the vocabulary and record decisions. Use `to-spec` and `to-tickets` when the result needs to move through the existing tracker. [Skills reference](https://github.com/mattpocock/skills#reference)
- **The feature already has an agreed spec.** Keep that document as the reference. Add Superpowers for implementation planning, test-driven development, and review where those steps are missing. [Superpowers workflow](https://github.com/obra/superpowers#the-basic-workflow)
- **The team wants to generate code from a spec.** Try a small generated component with an independently verified contract. Tessl's framework launch illustrates the approach with specs that direct generation and tests that check the result. Evaluate how regeneration handles intentional changes before making the spec the only editable source. [Tessl framework launch](https://tessl.io/blog/tessl-launches-spec-driven-framework-and-registry)

Treat these recommendations as workflow fits. Pilot a framework on a representative change and check how it affects clarification, verification, and later maintenance. Practitioner research reports more reliable agent behavior alongside greater planning and review effort. [Spec-Driven Development as Prescribed and as Practiced](https://arxiv.org/abs/2608.25202)
