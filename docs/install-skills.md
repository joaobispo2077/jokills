# Install Jokills skills

These skill packages are maintained by [@joaobispo2077](https://github.com/joaobispo2077). Each package lives under [`skills/`](../skills/) and includes its instructions and any referenced templates, examples, or scripts. Copy the full folder so those resources stay available.

## Install with the Skills CLI

Run this from the project that will use the skills. The explicit skill list selects the four public Jokills packages. Replace the agent list with one agent name to install for that client only. [Skills CLI](https://github.com/vercel-labs/skills)

```sh
npx skills add joaobispo2077/jokills --skill jokit-audit harness-pipelines sls-to-cdk-migration commit-changelog --agent claude-code codex cursor --copy
```

To install from a local checkout, replace `joaobispo2077/jokills` with the path to its `skills/` folder, such as `../jokills/skills`. The GitHub command uses the files published in the repository. Use Node.js 22.20 or later for the Skills CLI.

## Install by copying folders

Copy each desired `skills/<name>/` folder from Jokills into the project that will use it. Open or reload that project in the agent.

| Client | Project destination | Example invocation | Documentation |
| --- | --- | --- | --- |
| Claude Code | `.claude/skills/<name>/` | `/jokit-audit` | [Claude Code skills](https://code.claude.com/docs/en/skills#choose-where-skills-load) |
| Codex | `.agents/skills/<name>/` | `$jokit-audit` | [Codex skills](https://learn.chatgpt.com/docs/build-skills) |
| Cursor | `.agents/skills/<name>/` or `.cursor/skills/<name>/` | `/jokit-audit` from Agent chat | [Cursor skills](https://prod.cursor.com/changelog/2-4#skills) |

Consult the selected skill's `SKILL.md` for its workflow. The Harness and Serverless to CDK helpers run locally with Node.js, read local input files, and print summaries. For live evidence, use the target project's existing tools and permissions.
