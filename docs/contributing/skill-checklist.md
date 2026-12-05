# Skill checklist

Go through this before you open a skill pull request.

## Rules

- [ ] Every rule can be answered with yes or no.
- [ ] No rule says "nice", "modern" or "clean".
- [ ] Each ban comes with something to do instead.

## Files

- [ ] `SKILL.md` is under 300 lines.
- [ ] Its front matter `description` says when to use the skill.
- [ ] Details are in `references/`.
- [ ] Examples show a bad and a good version.
- [ ] The id matches in the folder name, `skill.yaml` and `SKILL.md`.

## Design

- [ ] Values come from tokens, not fixed colours or sizes.
- [ ] Hover, focus-visible, active, disabled, loading and error states are covered.
- [ ] Light and dark themes are covered.
- [ ] Contrast (4.5:1 for body text) and keyboard use are covered.
- [ ] Reduced motion is covered.

## Proof

- [ ] Tested on at least five prompts, with and without the skill.
- [ ] Before and after screenshots are in the pull request.
- [ ] No copied logos, text or layouts from other products.

## Safety

- [ ] The skill never tells an agent to run commands, fetch URLs or touch files unrelated to UI.
