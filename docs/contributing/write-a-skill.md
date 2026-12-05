# Write a skill

The catalog lists 76 styles. One, Devtool Noir, is written. Every other style is
waiting for someone to write it; that is the most useful contribution you can make.

## 1. Pick a style

Choose a style with an open [`new-skill`](https://github.com/Hilal-11/slopless-ui-skills/labels/new-skill)
issue, or open one with the **Skill or preset proposal** template. Its catalog entry in
`apps/web/lib/styles/data/` already has a description, tokens and starter rules; treat
them as a draft, not as the finished skill.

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

In the style's entry in `apps/web/lib/styles/data/set-*.ts`, set `status: "available"`
and `source: ".claude/skills/<id>"`. In its docs page, remove `status: planned` from the
front matter. Then go through the [skill checklist](skill-checklist.md).
