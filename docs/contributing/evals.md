# Evals

An eval answers one question: **is the result better with the skill than without it?**

## By hand, today

1. Take the prompts from the skill's `evals/prompts.yaml`.
2. Run each one in a clean project without the skill.
3. Run it again with the skill.
4. Take screenshots at 375px and 1440px wide.
5. Answer every rubric question with yes or no.
6. Compare the number of yes answers.

Use the same agent, model and starting project for both runs.

## Be fair

- Run each prompt more than once, because results vary.
- If someone else scores the results, hide which one used the skill.
- Share the failures as well as the wins.

## Planned

A runner will execute the prompts, take the screenshots and score them, and the results
will be public. A change to a skill must not lower its score.
