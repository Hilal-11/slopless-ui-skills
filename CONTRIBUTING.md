# Contributing to SloplessUI

Thanks for helping AI agents build better interfaces. Designers, writers and
engineers are all welcome here: a good rule or a sharp example is as valuable
as code.

By taking part you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to contribute

- **Write a skill:** a framework (L2), pattern (L3) or domain (L4) skill.
- **Design a preset (L5):** a new aesthetic, with tokens, rules and examples.
- **Add an agent guide:** how to use skills in Cursor, Copilot, Windsurf,
  Codex, Gemini CLI, Cline or another tool.
- **Improve the docs** in `apps/web/content/docs`.
- **Build tooling** in `packages/`: schema, compiler, CLI.
- **Report slop:** a screen an agent built with a skill that still looks
  generic. Before/after screenshots are gold.

## Local setup

Requires Node.js 22+, pnpm 10 and Git.

```bash
git clone https://github.com/<your-username>/slopless-ui-skills.git
cd slopless-ui-skills
pnpm install
pnpm dev
```

Open http://localhost:3000.

> This repository uses Next.js 16, which has breaking changes from earlier
> versions. Check the guides in `apps/web/node_modules/next/dist/docs/` before
> changing routing, caching or config.

## Repository layout

| Path | What lives there |
|---|---|
| `.claude/skills/` | Skill sources (Devtool Noir today) |
| `apps/web/` | The website and docs (Next.js, Fumadocs, MDX) |
| `apps/web/content/docs/` | Every docs page, as MDX |
| `packages/schema/` | Zod schemas for `skill.yaml` and `slopless.config.json` |
| `packages/cli/` | The `slopless` CLI (in progress) |
| `DESIGN.md` | Design rules for this repository's own UI |

The full architecture is described in the
[architecture docs](https://sloplessui.com/docs/contribute/architecture).

## Writing or changing a skill

Read [write a skill](https://sloplessui.com/docs/contribute/write-a-skill) and
go through the [skill checklist](https://sloplessui.com/docs/contribute/skill-checklist).
The short version:

1. **Keep `SKILL.md` short.** Rules the agent must always follow go there;
   detail goes in `references/`.
2. **Don't repeat lower layers.** An L2+ skill never restates L0 foundation
   rules.
3. **No hard-coded design values.** Refer to design-profile tokens
   (`color.accent`, `font.display`…) so a project's `DESIGN.md` can override
   them.
4. **Stay agent-neutral.** Agent-specific formats belong in the compiler, not
   in skill sources.
5. **Show, don't decorate.** Include a working example and eval prompts in
   `evals/prompts.yaml`.
6. **Don't lower eval scores** (once evals run in CI).
7. **Never** include instructions that tell an agent to run commands, fetch
   URLs or touch files unrelated to UI. Skills are read by agents with access
   to people's machines.
8. **Narrow and deep beats broad and shallow.** One excellent skill is worth
   more than five thin ones.

Before/after screenshots of the same prompt with and without your skill make
a skill PR much easier to review.

## Our own UI must be slopless

The website is the product's proof. UI changes must follow `DESIGN.md`:
no purple gradients, no emoji icons, one spacing scale, every state designed,
accessible, and correct in both themes. See
[what counts as slop](https://sloplessui.com/docs/concepts/slop).

## Docs changes

Docs live in `apps/web/content/docs`. Follow the
[docs guide](https://sloplessui.com/docs/contribute/docs): short sentences,
concrete examples, and mark unbuilt features as **Soon**. Never document a
planned feature as if it works.

## Before you open a pull request

```bash
pnpm lint
pnpm typecheck
pnpm build
```

1. Keep the change small and focused.
2. Fill in the pull request template and link the issue (`Closes #123`).
3. For UI changes, add screenshots in both themes, at phone and desktop width.
4. Explain what you changed and why.

## Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org):

```
feat(skills): add form-validation pattern skill
fix(web): keep focus ring visible in the docs sidebar
docs: add Windsurf agent guide
```

## License

By contributing, you agree that your contributions are licensed under the
[MIT License](LICENSE).
