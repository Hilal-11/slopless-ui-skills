# Security Policy

SloplessUI skills are read by AI coding agents that run on people's machines,
often with permission to edit files and run commands. That makes the content
of a skill security-sensitive, not just the code.

## Supported versions

Only the latest `main` branch, the website at https://slopless-ui-skills.vercel.app and the
latest published release of each package receive security fixes.

## Reporting a vulnerability

**Please do not open a public issue or pull request for security problems.**

1. Go to the [Security tab](https://github.com/Hilal-11/slopless-ui-skills/security).
2. Click **Report a vulnerability**.
3. Describe the problem, where it is, how to reproduce it and its impact.

You can expect an acknowledgement within **3 working days**, an initial
assessment within **7 days**, and credit in the advisory unless you prefer to
stay anonymous.

## Scope

In scope:

- **Prompt injection in skills:** any text in `SKILL.md`, `references/`,
  `examples/` or evals that could make an agent run commands, fetch remote
  content, exfiltrate data, or change files beyond the UI work it was asked to do
- The `slopless` CLI (once released): writing outside the project, overwriting
  user-edited files without a diff, unsafe downloads, lockfile tampering
- The registry and package publishing: anything that lets someone ship a
  modified skill under our name
- The website: XSS, injection, or leaking data

Out of scope:

- An agent ignoring a design rule (that's a regular bug)
- Missing security headers with no demonstrated impact
- Vulnerabilities in third-party agents or services themselves

## Safe harbor

We will not take action against anyone who researches and reports in good
faith, avoids harming users, and gives us reasonable time to fix the problem
before disclosing it.
