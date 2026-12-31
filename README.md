# Jokills

Agent skills I build and tools I use day to day.

## Skills from Jokills

**jokit-audit** checks an implementation against its spec, plan, and tasks, then reports severity, evidence, and fixes. I built it on GitHub Spec Kit and adapted the visual format from Aris’s audit command. [Skill source](skills/jokit-audit/SKILL.md) · [Aris’s audit format](https://github.com/madebyaris/spec-kit-command-cursor/blob/main/.cursor/commands/audit.md#phase-4-generate-report) · [@joaobispo2077](https://github.com/joaobispo2077)

Install the complete skill folders in [Claude Code, Codex, or Cursor](docs/install-skills.md). [Changelog](CHANGELOG.md) · [Release workflow](docs/releases.md)

- **Harness Pipelines** helps you [build a private review preset](skills/harness-pipelines/references/discover-pipeline.md) and check diffs, approvals, and deploy steps. [Skill](skills/harness-pipelines/SKILL.md)
- **Serverless to CDK** plans and audits an in-place migration that preserves the existing CloudFormation stack and resource identities. [Skill](skills/sls-to-cdk-migration/SKILL.md)
- **Commit Changelog** groups Git changes into atomic commits and drafts release notes. [Skill](skills/commit-changelog/SKILL.md)

## Tools and skills I recommend

Two favorites are my own `jokit-audit` for reviewing finished work and Matt Pocock’s `grill-me` for stress-testing a plan. [grill-me](https://github.com/mattpocock/skills/blob/main/docs/productivity/grill-me.md)

### Basic kit (6 tools)

Use the [Zero Kit prompt](prompts/zero-kit.md) to check an agent’s setup and fill in missing tools.

| Tool | What I use it for | Upstream |
| --- | --- | --- |
| Spec Kit | Turn requirements into a spec, implementation plan, and tasks. | [Spec Kit](https://github.com/github/spec-kit) |
| Caveman | Keep agent replies and reviews short while preserving technical details. | [Caveman](https://github.com/juliusbrussee/caveman) |
| RTK | Filter noisy terminal output. | [RTK](https://github.com/rtk-ai/rtk) |
| Ponytail | Make the smallest change that fully solves the problem. | [Ponytail](https://github.com/dietrichgebert/ponytail) |
| ai-memory | Retain project knowledge across agent sessions. I verified local search and full-page reads. Writes remain untested. | [ai-memory](https://github.com/akitaonrails/ai-memory) |
| Artcraft Skills | Create images, layouts, motion, and video in ArtCraft apps. | [Artcraft Skills](https://github.com/midasmatterhorn/artcraft-skills) |

I use Caveman, RTK, and Ponytail together.

| Tool | On the same bug fix |
| --- | --- |
| Caveman | Write a short summary that still includes the cause, fix, and checks. |
| RTK | Filter routine test output and read the full trace when it matters. |
| Ponytail | Reuse the existing code path and cover the affected cases without overbuilding. |

The optional Caveman proxy and RTK pipelines can overlap. I use the Caveman reply skill with RTK command filtering. For full output, my RTK version uses `rtk proxy <command>`. Current docs use `rtk bypass <command>`. [Caveman proxy](https://github.com/juliusbrussee/caveman#read-less-429-cheaper-sessions) · [RTK documentation](https://github.com/rtk-ai/rtk#want-to-go-further-pipelines)

### Situational kit

I mix skills from these toolkits as needed and carry one plan forward.

| Toolkit | When I reach for it | What I pick |
| --- | --- | --- |
| pstack | A defect or slowdown needs evidence. | Reproduce the bug or measure performance against a baseline. [pstack workflows](https://github.com/backnotprop/pstack#usage) |
| Matt Pocock’s skills | Requirements or domain language need agreement. | `grill-me` or `grill-with-docs` for decisions, then `to-spec` or `to-tickets` for handoff. [Skills reference](https://github.com/mattpocock/skills#reference) |
| Superpowers | A change needs explicit design, build, and review checkpoints. | Pick the planning, worktree, TDD, or code review skill the work needs. [Superpowers workflow](https://github.com/obra/superpowers#the-basic-workflow) |

- **Long-running work.** dkitchen coordinates multi-agent jobs and verification through GitHub issues. [dkitchen](https://github.com/917Dhj/dkitchen)
- **UI checks.** UI Diff for before-and-after review, or Playwright alone for repeatable browser and screenshot assertions. [UI Diff](https://github.com/imuratalpay/ui-diff) · [Skill reference](https://www.typingmind.com/skills/imuratalpay-ui-diff) · [Playwright](https://playwright.dev/docs/test-snapshots)
- **Video.** HyperFrames for composition and rendering, Media Use for assets, and AVO for video workflows. [HyperFrames](https://github.com/heygen-com/hyperframes) · [Media Use](https://github.com/heygen-com/hyperframes#skills)
- **Web and desktop.** OpenBot Browser for web apps and Computer Use for desktop controls. [OpenBot](https://github.com/nightly-labs/openbot) · [Computer Use](https://github.com/nightly-labs/openbot/blob/main/docs/architecture/computer-use.md)

[Choosing a spec framework](docs/choosing-a-spec-framework.md) compares Spec Kit, OpenSpec, BMad, and Kiro across concrete use cases.

## Publishing rules

Share only approved files and fields. Use synthetic examples and repository-relative paths. Scan and review the exact material and outgoing Git metadata before publishing. Keep personal and confidential details private.
