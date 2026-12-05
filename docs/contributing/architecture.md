# Architecture

## The path of a skill

| Step | What happens | Status |
| --- | --- | --- |
| **Write** | A person writes the skill once, as a folder of Markdown and YAML. | Works |
| **Check** | CI validates its format against the schema. | Planned |
| **Compile** | One skill becomes each agent's format (Claude Code, Cursor, Copilot, Windsurf, `AGENTS.md`). | Planned |
| **Evaluate** | Results are compared with and without the skill. | Manual today |
| **Publish** | It is served from a registry the CLI installs from. | Planned |

## Folders

| Folder | Purpose | Status |
| --- | --- | --- |
| `.claude/skills/` | Skill sources. Devtool Noir lives here today. | Works |
| `apps/web` | Website and docs (Next.js 16, Fumadocs, MDX) | Works |
| `apps/web/content/docs` | Every docs page, as MDX | Works |
| `apps/web/lib/styles` | The style catalog: 76 styles, their tokens, rules and status | Works |
| `apps/web/components/styles` | Live previews, `/skills` and `/showcase` browsers | Works |
| `packages/schema` | Zod schemas for `skill.yaml` and `slopless.config.json` | Empty, ready to start |
| `packages/cli` | The `sloplessui` npm package (`slopless` command) | Empty, ready to start |
| `packages/compiler` | Agent formats | Planned |
| `packages/audit` | Static checks for slop in existing code | Planned |

## How the catalog fits together

The website and the docs read the same data, so they never disagree:

- `apps/web/lib/styles/data/set-*.ts`: one entry per style (name, category, tokens, rules, `status`).
- `apps/web/app/(site)/skills/`: the catalog and one page per style.
- `apps/web/content/docs/skills/(category)/<slug>.mdx`: one docs page per style, built from components that read the same entry.

When a skill is written, its source goes in `.claude/skills/<id>/` and its entry switches to `status: "available"`.

## Rules

1. Skills stay short. Detail goes in `references/`.
2. Skills use tokens, not fixed values, so a project's design profile can override them.
3. Agent-specific formats live only in the compiler, never in skill sources.
4. A few excellent skills are better than many thin ones.
