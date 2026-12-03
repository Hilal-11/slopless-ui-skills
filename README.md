<div align="center">

<img src="apps/web/app/icon.svg" alt="SloplessUI logo" width="56" height="56" />

# SloplessUI

**Your AI writes code. SloplessUI makes it look designed.**

Design skills for AI coding agents. Your agent reads them while it writes UI code, so screens stop looking generic: no purple gradients, no random padding, no cards that don't belong together.

[![License: MIT](https://img.shields.io/badge/license-MIT-black.svg)](LICENSE)
[![Status: preview](https://img.shields.io/badge/status-preview-black.svg)](https://sloplessui.com/docs/status)
[![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-black.svg)](https://nodejs.org)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-black.svg)](CONTRIBUTING.md)
[![GitHub stars](https://img.shields.io/github/stars/Hilal-11/slopless-ui-skills?style=social)](https://github.com/Hilal-11/slopless-ui-skills/stargazers)

[Website](https://sloplessui.com) · [Docs](https://sloplessui.com/docs) · [Quickstart](#quickstart) · [Agents](#works-with-your-agent) · [Status](#project-status) · [Contributing](#contributing)

<br />

<img src="docs/screenshots/landing-light.png" alt="SloplessUI home page with a slider that compares generic and designed screens" width="100%" />

</div>

---

## The problem

AI coding agents write interfaces that work. They also tend to look the same: purple gradients, rounded cards with shadows, everything centered, a different spacing scale on every screen. Explaining good design in every prompt doesn't scale.

## The idea

A **skill** is a small folder of design rules, examples and checks. Your agent loads it while it writes UI, so the rules apply to every screen without you repeating them.

```text
.claude/skills/devtool-noir/
  SKILL.md          rules the agent reads first
  skill.yaml        metadata: layer, platforms, tokens, triggers
  references/       tokens, components, sections, motion, mobile
  examples/         tokens.css (Tailwind v4) and components.tsx
  evals/            prompts used to test the skill
```

Your project keeps control: a `DESIGN.md` (and later `slopless.config.json`) sets your accent, fonts and radius, and those values override the skill's defaults. The rules stay; the values become yours.

### What a session looks like

The agent reads the skill, finds what breaks the rules, fixes it and checks the result. This example is illustrative. The file names and rule numbers come from the real skill.

<img src="docs/screenshots/agent-session-light.png" alt="Example session: the agent reads the Devtool Noir skill, lists six problems in a plan card, shows the code change and the finished card" width="100%" />

| Before | Rule | After |
|---|---|---|
| Purple to pink gradient | Rule 5 | Neutral button |
| Drop shadow on a dark card | Rule 12 | Thin border |
| Emoji used as an icon | Rule 20 | No emoji |
| No loading state | Rule 21 | Loading state added |
| "Upgrade!" | Rule 22 | "Change plan" |

---

## Quickstart

SloplessUI is in preview. One preset is ready today, **Devtool Noir**, in Claude Code's skill format. The CLI is not on npm yet, so you copy the skill by hand.

**1. Get the skill**

```bash
git clone https://github.com/Hilal-11/slopless-ui-skills.git
```

**2. Copy it into your project** (run from your project folder)

macOS and Linux:

```bash
mkdir -p .claude/skills && cp -r ../slopless-ui-skills/.claude/skills/devtool-noir .claude/skills/
```

Windows (PowerShell):

```powershell
New-Item -ItemType Directory -Force .claude/skills
Copy-Item -Recurse ../slopless-ui-skills/.claude/skills/devtool-noir .claude/skills/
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
Build the incident history page. Use the devtool-noir skill and DESIGN.md.
```

**5. Check it** with the skill's own checklist:

```text
Run the devtool-noir self-check on this page and fix anything that fails.
```

---

## Works with your agent

Claude Code reads the skill folder as it is. For the other agents, copy the same folder to `design/devtool-noir/` and add one short file that points to it.

| Agent | What you add | Guide |
|---|---|---|
| **Claude Code** | `.claude/skills/devtool-noir/` | [Claude Code](https://sloplessui.com/docs/guides/agents/claude-code) |
| **Cursor** | `.cursor/rules/devtool-noir.mdc` | [Cursor](https://sloplessui.com/docs/guides/agents/cursor) |
| **GitHub Copilot** | `.github/instructions/devtool-noir.instructions.md` | [Copilot](https://sloplessui.com/docs/guides/agents/copilot) |
| **Windsurf** | `.windsurf/rules/devtool-noir.md` | [Windsurf](https://sloplessui.com/docs/guides/agents/windsurf) |
| **Codex** | A section in `AGENTS.md` | [Codex](https://sloplessui.com/docs/guides/agents/codex) |
| **Gemini CLI** | A section in `GEMINI.md` | [Gemini CLI](https://sloplessui.com/docs/guides/agents/gemini-cli) |
| **Cline** | `.clinerules/devtool-noir.md` | [Cline](https://sloplessui.com/docs/guides/agents/cline) |

---

## Screenshots

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/docs-light.png" alt="Introduction page of the docs, light theme" />
      <p align="center"><b>Docs</b>, light theme</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/project-structure-dark.png" alt="Project structure page of the docs, dark theme" />
      <p align="center"><b>Project structure</b>, dark theme</p>
    </td>
  </tr>
</table>

The website is built with the Devtool Noir skill itself. It's the product's proof.

---

## Skill layers

Skills are organized in layers, so a project loads only what applies:

| Layer | Answers | Example |
|---|---|---|
| **L0 Foundations** | What is good design anywhere? | Spacing on one scale |
| **L1 Platforms** | What do users of this platform expect? | Safe areas on iOS |
| **L2 Frameworks** | How is that written in this stack? | `ThemeData` in Flutter |
| **L3 Patterns** | How does this kind of screen work? | Form validation |
| **L4 Domains** | What does this industry need? | Money amounts in fintech |
| **L5 Presets** | What should it look like? | **Devtool Noir** (available now) |
| **L6 Audit** | What is wrong with what we have? | Low-contrast text |

Read more in [what is a skill](https://sloplessui.com/docs/concepts/what-is-a-skill) and [skill layers](https://sloplessui.com/docs/concepts/layers).

---

## Project status

| Works today | Planned |
|---|---|
| Devtool Noir preset | Skill validator and compiler for Claude Code, Cursor and `AGENTS.md` |
| Skill format (`skill.yaml`, `SKILL.md`) | `slopless` CLI: `init`, `add`, `list`, `update` |
| Guides for seven agents | `slopless audit`, MCP server, more presets and agents |
| Website and docs at [sloplessui.com](https://sloplessui.com) | Visual audits, GitHub Action, community skills |

The full plan is on the [status page](https://sloplessui.com/docs/status). Finished work goes in the [changelog](https://sloplessui.com/changelog).

---

## Repository layout

```text
.claude/skills/       skill sources (Devtool Noir today)
apps/
  web/                sloplessui.com: landing, docs (Fumadocs + MDX), skill pages
    content/docs/     all documentation as MDX
packages/
  schema/             planned: Zod schemas for skill.yaml and slopless.config.json
  cli/                planned: the `slopless` CLI
docs/screenshots/     images used in this README
DESIGN.md             design rules for this repository's own UI
```

Built with Node.js 22, pnpm workspaces, Turborepo, Next.js 16, React 19, Tailwind CSS 4, Fumadocs and Zod.

---

## Develop locally

Requires **Node.js 22+** and **pnpm 10**.

```bash
pnpm install
```

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `pnpm dev` | Start the website |
| `pnpm build` | Production build |
| `pnpm lint` | Lint all packages |
| `pnpm typecheck` | Type-check all packages |

---

## Contributing

There's a lot to build, and design-minded contributors are as welcome as engineers:

- **Write a skill:** a framework, pattern or domain skill. Start with [write a skill](https://sloplessui.com/docs/contribute/write-a-skill) and the [skill checklist](https://sloplessui.com/docs/contribute/skill-checklist).
- **Design a preset:** a new aesthetic with its own tokens and rules.
- **Add an agent guide:** show how to use skills in your tool of choice.
- **Improve the docs:** every page lives in `apps/web/content/docs`.
- **Build the tooling:** schema, compiler and CLI in `packages/`.

Read **[CONTRIBUTING.md](CONTRIBUTING.md)** before opening a pull request, and follow the **[Code of Conduct](CODE_OF_CONDUCT.md)**. Security issues go through **[SECURITY.md](SECURITY.md)**.

---

## Support

If SloplessUI helps your agent ship better screens, **star the repo**. It helps other developers find it.

## License

[MIT](LICENSE)
