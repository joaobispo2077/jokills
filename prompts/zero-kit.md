# Zero Kit

Copy the prompt below into a new agent session.

---

Check which of the six basic tools this agent can actually use in this project. Inspect the existing setup first. Reuse working installations and follow each upstream's installation instructions for this agent. Install missing basics locally where supported and authorized. Leave shared settings and existing hooks intact. If a tool needs credentials, wider access, or a different host, explain the missing requirement.

## Basic kit

1. [Spec Kit](https://github.com/github/spec-kit) turns requirements into a spec, plan, and tasks. Check that the agent can discover the relevant commands or skills.
2. [Caveman](https://github.com/juliusbrussee/caveman) keeps replies and reviews short. Keep the cause, evidence, and next action.
3. [RTK](https://github.com/rtk-ai/rtk) filters terminal output. Check a read-only command and confirm how to get full output with the installed version.
4. [Ponytail](https://github.com/dietrichgebert/ponytail) keeps the implementation small. Reuse existing code and cover the affected behavior.
5. [ai-memory](https://github.com/akitaonrails/ai-memory) retrieves project knowledge across sessions. Verify local search and a full-page read where permitted. Leave writes untested and keep page contents private.
6. [Artcraft Skills](https://github.com/midasmatterhorn/artcraft-skills) supports creative work. Check which skills the agent can load and distinguish that from access to the creative apps.

Use Caveman for wording, RTK for command output, and Ponytail for implementation scope. Avoid stacking two output filters on the same command.

## Situational kit

Recommend these only when the work calls for them. Leave them out of the default installation.

- [dkitchen](https://github.com/917Dhj/dkitchen) for coordinating long-running jobs.
- [pstack](https://github.com/backnotprop/pstack) for reproducing a bug or measuring a change.
- [Matt Pocock’s skills](https://github.com/mattpocock/skills) for clarifying decisions with `grill-me` before planning.
- [Superpowers](https://github.com/obra/superpowers) for structured design, testing, and review.
- [UI Diff](https://github.com/imuratalpay/ui-diff) for visual comparisons or [Playwright](https://playwright.dev/) alone for browser checks.

Keep HyperFrames, Media Use, and AVO for video work. Keep OpenBot Browser and Computer Use for web and desktop tasks.

## Report back

Return one row per basic tool with its status, what you checked, what changed, and any remaining action. Distinguish installed, usable, and unverified capabilities. Omit private paths, identifiers, credentials, and raw output.
