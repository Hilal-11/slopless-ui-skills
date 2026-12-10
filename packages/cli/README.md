# sloplessui

Install [SloplessUI](https://slopless-ui-skills.vercel.app) design skills into your project, so your AI coding agent stops shipping generic UI.

```bash
npx sloplessui init
npx sloplessui add devtool-noir-agent-skill
```

Requires Node.js 22.12 or newer.

## Commands

| Command | What it does |
| --- | --- |
| `sloplessui init` | Creates `.claude/skills` and reports the agents it finds. Safe to run again. |
| `sloplessui add <skill...>` | Installs one or more skills into `.claude/skills/<skill>/`, with their dependencies. |
| `sloplessui list` | Shows the skills you can install and marks the ones you have. |
| `sloplessui --help` | Shows commands, options and examples. |

The package also installs the short name `slopless`, so `npm i -g sloplessui` gives you `slopless add devtool-noir-agent-skill`.

### Examples

```bash
# Several skills at once
npx sloplessui add devtool-noir-agent-skill shadcn-ui-agent-skill

# Replace an installed skill without being asked (CI)
npx sloplessui add devtool-noir-agent-skill --overwrite

# Another project folder
npx sloplessui add devtool-noir-agent-skill --cwd ../my-app

# Another registry, e.g. a local copy of the website
npx sloplessui list --registry http://localhost:3000/registry
```

## Options

| Option | Commands | Meaning |
| --- | --- | --- |
| `-o, --overwrite` | `add` | Replace installed skills without asking |
| `--cwd <dir>` | all | Project folder (default: the current folder) |
| `--registry <url>` | all | Registry URL. Also `SLOPLESSUI_REGISTRY_URL`. |
| `-v, --version` | | Print the version |

## Behaviour

- **Never overwrites silently.** If a skill is installed, `add` asks first (default No). Without a terminal, or in CI, it keeps your copy unless you pass `--overwrite`.
- **All or nothing.** Files go to a temporary folder first. Your old copy is restored if anything fails.
- **Safe paths.** Skill names must be lowercase letters, digits and dashes. Every file path from the registry is checked; a path outside the skill folder stops the install before anything is written.
- **Clear failures.** Network errors are retried once, requests time out after 15 seconds, and invalid registry responses are rejected. The exit code is `1` on any error.

## Registry

The CLI does not contain any skills. It reads static JSON from the registry (default `https://slopless-ui-skills.vercel.app/registry`):

```text
index.json            { "version": 1, "skills": [{ "name", "version", "description", "dependencies" }] }
skills/<name>.json    { "name", "version", "description", "dependencies", "files": [{ "path", "content", "encoding"? }] }
```

`encoding` is `"base64"` for binary files and absent for text. The website generates these files from `.claude/skills/` with `pnpm registry:build`, so a new skill is installable as soon as the site deploys, without a new CLI release.

## Development

From the repository root:

```bash
pnpm install
pnpm --filter sloplessui build      # bundle to dist/ with tsup
pnpm --filter sloplessui test       # vitest
pnpm --filter sloplessui typecheck

# Try it against the local website (pnpm dev in another terminal)
node packages/cli/dist/index.js list --registry http://localhost:3000/registry
```

Source layout:

| File | Responsibility |
| --- | --- |
| `src/index.ts` | Commands, prompts and terminal output |
| `src/operations.ts` | `init` and `add`: planning, dependencies, overwrite rules |
| `src/registry.ts` | Fetching and validating registry JSON |
| `src/install.ts` | Path checks and atomic writes to `.claude/skills` |
| `src/agents.ts` | Detecting which agents a project uses |

## Publishing

```bash
cd packages/cli
npm publish        # runs typecheck, tests and build first
```

## License

MIT
