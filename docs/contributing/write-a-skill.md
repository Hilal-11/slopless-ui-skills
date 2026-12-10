# Write a skill

Devtool Noir is written. The next skills are listed in `apps/web/lib/skills.ts` with
`status: "coming-soon"`.

## 1. Pick a skill

Choose a skill with an open [`new-skill`](https://github.com/Hilal-11/slopless-ui-skills/labels/new-skill)
issue, or propose one with the **Skill or preset proposal** template. New skill ids follow
one convention: `<subject>-agent-skill`, in lowercase kebab-case.

## 2. See what goes wrong

Give an agent five prompts for that style **without** the skill. Write down every
mistake it makes. Those mistakes become your rules.

## 3. Create the folder

Use Devtool Noir as the model:

```text
.claude/skills/<id>/
  SKILL.md           rules the agent reads first (under 300 lines)
  skill.yaml         metadata: id, name, description, platforms, tokens
  references/        tokens, components, layouts, motion
  examples/          tokens.css and a component example
  evals/prompts.yaml prompts used to test the skill
```

## 4. Write the rules

Every rule must be answerable with yes or no, and every ban needs a replacement.

```md
1. Every heading MUST use the display font at the scale in references/tokens.md.
2. NEVER put body text on the gradient; use a solid surface instead.
```

## 5. Test it

Run the same five prompts **with** the skill. Put the before and after screenshots in
your pull request; they are what reviewers look at first.

## 6. Cut it down

Remove any rule that changed nothing. Shorter skills are followed better.

## 7. Mark it available

In its entry in `apps/web/lib/skills.ts`, set `status: "available"`. In its docs page,
`apps/web/content/docs/skills/<id>.mdx`, remove `status: planned` from the front matter. Then go through the [skill checklist](skill-checklist.md).

## 8. Make it installable

The CLI installs skills from the registry in `apps/web/public/registry`, which is built from `.claude/skills`. Rebuild it and commit the result:

```bash
pnpm registry:build
```

The folder name, the `name` in `SKILL.md` and the `id` in `skill.yaml` must match. The `version` in `skill.yaml` is the version users see, so raise it when you change the skill. The `evals/` folder stays in the repository and is not installed.

Try the install against your local site (`pnpm dev`, then in an empty folder):

```bash
node <repo>/packages/cli/dist/index.js add <id> --registry http://localhost:3000/registry
```
