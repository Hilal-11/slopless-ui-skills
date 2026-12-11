<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="apps/web/public/icon-light.png" />
  <img src="apps/web/public/icon-dark.png" alt="SloplessUI logo" width="56" height="54" />
</picture>

# SloplessUI

**Your AI writes code. SloplessUI makes it look designed.**

Open-source design skills for AI coding agents. Your agent reads them while it writes UI, so screens stop looking generic: no purple gradients, no cards inside cards, no emoji standing in for icons.

[![License: MIT](https://img.shields.io/badge/license-MIT-black.svg)](LICENSE)
[![Status: preview](https://img.shields.io/badge/status-preview-black.svg)](https://slopless-ui-skills.vercel.app/docs/status)
[![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-black.svg)](https://nodejs.org)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-black.svg)](CONTRIBUTING.md)
[![Good first issues](https://img.shields.io/github/issues/Hilal-11/slopless-ui-skills/good%20first%20issue?label=good%20first%20issues&color=black)](https://github.com/Hilal-11/slopless-ui-skills/labels/good%20first%20issue)
[![GitHub stars](https://img.shields.io/github/stars/Hilal-11/slopless-ui-skills?style=social)](https://github.com/Hilal-11/slopless-ui-skills/stargazers)

[Website](https://slopless-ui-skills.vercel.app) · [Docs](https://slopless-ui-skills.vercel.app/docs) · [Skills](https://slopless-ui-skills.vercel.app/skills) · [Contributing](#contributing) · [Issues](https://github.com/Hilal-11/slopless-ui-skills/issues)

<br />

<img src="docs/screenshots/landing-light.png" alt="SloplessUI home page" width="100%" />

</div>

---

## The problem

Ask an AI agent for a landing page and you can usually guess the result before it renders: a purple-to-pink gradient, rounded cards with shadows, everything centred, a different spacing scale on every screen. Describing good design in every prompt doesn't scale.

## The idea

A **skill** is a small folder of design rules, tokens, examples and a self-check. Your agent loads it while it writes UI, so the rules apply to every screen without you repeating them.

```text
.claude/skills/devtool-noir-agent-skill/
  SKILL.md          rules the agent reads first
  skill.yaml        metadata: name, platforms, tokens
  references/       tokens, components, layouts, motion, mobile
  examples/         tokens.css (Tailwind v4) and components.tsx
  evals/            prompts used to test the skill
```

## See it in action

<img src="docs/screenshots/agent-session-light.png" alt="Claude Code fixing a billing card with the Devtool Noir skill: six rule breaks found and fixed, then a self-check" width="100%" />

An illustrative session from the website: the agent reads the skill and `DESIGN.md`, finds six problems in one file (a purple gradient, a shadow on a dark card, an emoji used as an icon, a button with no loading state, vague button text, spacing off the 4px scale), fixes them, then runs the skill's self-check.

Your project keeps control: a `DESIGN.md` (and later `slopless.config.json`) sets your accent, fonts and radius, and those values override the skill's defaults. The rules stay; the values become yours.

## What works today

| Works today | Planned |
| --- | --- |
| `devtool-noir-agent-skill` and `pretty-ui-agent-skill`, two complete skills | Eight more, listed under [Skills](#skills) |
| [`sloplessui`](https://www.npmjs.com/package/sloplessui) CLI on npm: `init`, `add`, `list` | CLI: `update`, design profile setup, more agents |
| Guides for seven agents and nine web frameworks | |
| Website and docs | Schema validation, compiler, `slopless audit`, MCP server |
| Skill format (`skill.yaml`, `SKILL.md`) | iOS and Android skills |

SloplessUI is in preview, and everything is free and MIT-licensed. The [status page](https://slopless-ui-skills.vercel.app/docs/status) has the full plan.

---

## Quickstart

**1. Set up your project** (run from your project folder; needs Node.js 22.12+)

```bash
npx sloplessui init
```

**2. Add a skill**

```bash
npx sloplessui add devtool-noir-agent-skill
```

It lands in `.claude/skills/devtool-noir-agent-skill/`, where Claude Code reads it. `npx sloplessui list` shows every skill. Installed globally (`npm i -g sloplessui`), the CLI also answers to the shorter name `slopless`. For other agents, see the [agents guide](https://slopless-ui-skills.vercel.app/docs/agents).

**Install by hand** (works today): clone the repository next to your project, then copy the skill from your project folder.

```bash
git clone https://github.com/Hilal-11/slopless-ui-skills.git
mkdir -p .claude/skills && cp -r ../slopless-ui-skills/.claude/skills/devtool-noir-agent-skill .claude/skills/
```

On Windows (PowerShell):

```powershell
New-Item -ItemType Directory -Force .claude/skills
Copy-Item -Recurse ../slopless-ui-skills/.claude/skills/devtool-noir-agent-skill .claude/skills/
```

**3. Say what is yours.** Create `DESIGN.md` in your project root:

```md
# Design brief

Product: a status page for small teams.
Feel: calm and precise.

- Accent: #22c55e
- Display font: Geist
- Mono font: Geist Mono
```

**4. Ask for a screen** by describing what it's for, not how it looks:

```text
Build the incident history page. Use the devtool-noir-agent-skill skill and DESIGN.md.
```

**5. Check it** with the skill's own checklist:

```text
Run the devtool-noir-agent-skill self-check on this page and fix anything that fails.
```

## Works with your agent

| Agent | Where the skill goes |
| --- | --- |
| **Claude Code** | `.claude/skills/devtool-noir-agent-skill/` |
| **Cursor** | `.cursor/rules/devtool-noir-agent-skill.mdc` |
| **GitHub Copilot** | `.github/instructions/devtool-noir-agent-skill.instructions.md` |
| **Windsurf** | `.windsurf/rules/devtool-noir-agent-skill.md` |
| **Codex** | A section in `AGENTS.md` |
| **Gemini CLI** | A section in `GEMINI.md` |
| **Cline** | `.clinerules/devtool-noir-agent-skill.md` |

The exact file for each agent is on the [Agents](https://slopless-ui-skills.vercel.app/docs/agents) page. Framework guides (React, Next.js, Vue, Nuxt, SvelteKit, Astro, Angular, Tailwind CSS, shadcn/ui, HTML) are in the [docs](https://slopless-ui-skills.vercel.app/docs/frameworks/react).

## Skills

| Skill | Status | Look |
| --- | --- | --- |
| `devtool-noir-agent-skill` | Available | Dark developer-tool UI: near-black, hairlines, one accent |
| `pretty-ui-agent-skill` | Available | Light-first product UI from PrettyBills: neutral greys, one brand blue, solid buttons |
| `shadcn-ui-agent-skill` | Coming soon | |
| `localhostui-agent-skill` | Coming soon | |
| `swiss-minimal-agent-skill` | Coming soon | |
| `editorial-agent-skill` | Coming soon | |
| `data-dashboard-agent-skill` | Coming soon | |
| `ecommerce-agent-skill` | Coming soon | |
| `neo-brutalism-agent-skill` | Coming soon | |
| `glassmorphism-agent-skill` | Coming soon | |

Every skill is named `<subject>-agent-skill`, in lowercase kebab-case: the folder name, the docs title and the name you pass to `npx sloplessui add`. The list lives in [`apps/web/lib/skills.ts`](apps/web/lib/skills.ts) and on the [skills page](https://slopless-ui-skills.vercel.app/skills).

---

## Contributing

There's a lot to build, and designers and writers are as welcome as engineers. Start here:

1. Browse the issues labelled [`good first issue`](https://github.com/Hilal-11/slopless-ui-skills/labels/good%20first%20issue) or [`help wanted`](https://github.com/Hilal-11/slopless-ui-skills/labels/help%20wanted).
2. Comment on the issue to say you're taking it, so two people don't do the same work.
3. Read **[CONTRIBUTING.md](CONTRIBUTING.md)** and the guide for your area below.
4. Open a pull request that links the issue (`Closes #123`).

| Area | Where it lives | Issues | Guide |
| --- | --- | --- | --- |
| **Write a skill** | `.claude/skills/`, `apps/web/lib/skills.ts` | [`new-skill`](https://github.com/Hilal-11/slopless-ui-skills/labels/new-skill) | [Write a skill](docs/contributing/write-a-skill.md) |
| **Improve a skill** | `.claude/skills/` | [`skill-quality`](https://github.com/Hilal-11/slopless-ui-skills/labels/skill-quality) | [Skill checklist](docs/contributing/skill-checklist.md), [Evals](docs/contributing/evals.md) |
| **CLI and schema** | `packages/cli`, `packages/schema` | [`area: cli`](https://github.com/Hilal-11/slopless-ui-skills/labels/area%3A%20cli), [`area: schema`](https://github.com/Hilal-11/slopless-ui-skills/labels/area%3A%20schema) | [Architecture](docs/contributing/architecture.md) |
| **Website** | `apps/web` | [`area: web`](https://github.com/Hilal-11/slopless-ui-skills/labels/area%3A%20web) | [CONTRIBUTING.md](CONTRIBUTING.md) |
| **Docs** | `apps/web/content/docs` | [`area: docs`](https://github.com/Hilal-11/slopless-ui-skills/labels/area%3A%20docs) | [Docs guide](docs/contributing/docs.md) |
| **Tooling and CI** | `.github/`, root config | [`dx`](https://github.com/Hilal-11/slopless-ui-skills/labels/dx) | [CONTRIBUTING.md](CONTRIBUTING.md) |
| **Accessibility** | anywhere | [`accessibility`](https://github.com/Hilal-11/slopless-ui-skills/labels/accessibility) | [CONTRIBUTING.md](CONTRIBUTING.md) |

Bigger pieces of work are labelled [`roadmap`](https://github.com/Hilal-11/slopless-ui-skills/labels/roadmap). Comment with your plan before you start one.

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report security issues through [SECURITY.md](SECURITY.md), not in public issues.

---

## Repository layout

```text
.claude/skills/            skill sources (Devtool Noir and Pretty UI today)
scripts/build-registry.mjs builds the registry from .claude/skills
apps/web/                  the website: landing, docs, skills, showcase, pricing
  public/registry/         the skill registry the CLI installs from (generated)
  app/(site)/              site pages (/skills, /showcase, /pricing, …)
  app/(docs)/              the docs app
  content/docs/            every docs page, as MDX
  lib/skills.ts            the list of skills and their status
packages/
  schema/                  Zod schemas for skill.yaml and slopless.config.json (to build)
  cli/                     the `sloplessui` CLI (init, add, list)
docs/
  contributing/            contributor guides
  screenshots/             images used in this README
DESIGN.md                  design rules for this repository's own UI
```

Built with Node.js 22, pnpm workspaces, Turborepo, Next.js 16, React 19, Tailwind CSS 4, Fumadocs and Zod.

## Develop locally

Requires **Node.js 22+** and **pnpm 10**.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the website |
| `pnpm build` | Production build |
| `pnpm lint` | Lint all packages |
| `pnpm typecheck` | Type-check all packages |
| `pnpm test` | Run the CLI tests |
| `pnpm registry:build` | Rebuild the skill registry in `apps/web/public/registry` from `.claude/skills` |
| `pnpm registry:check` | Fail if the registry is out of date (for CI) |

> This repository uses Next.js 16, which has breaking changes from earlier versions. Check the guides in `apps/web/node_modules/next/dist/docs/` before changing routing, caching or config.

---

## Support

If SloplessUI helps your agent ship better screens, **star the repo** so other developers can find it, or [buy me a coffee](https://buymeacoffee.com/hilal_11).

## License

[MIT](LICENSE)
