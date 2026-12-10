@apps/web/AGENTS.md

<!-- INCOMPLETE: sections 1-7 and most of section 8 are missing. Only the end of section 8 (CLI rules) onward was supplied. Do not invent the missing parts. -->

CLI rules: non-interactive mode for CI (`--yes` + flags), idempotent writes, never overwrite user-edited files without showing a diff, lockfile `slopless.lock` for reproducible installs.

## 9. Architecture

```
skills/** (canonical content)
   │  CI: validate → compile → evals → publish
   ├─► packages/compiler  → agent-specific outputs
   ├─► packages/evals     → benchmark scores
   └─► registry (static CDN first, API + DB later)
           │
   CLI · MCP server · website · GitHub Action · IDE extension
```

### Monorepo layout (pnpm workspaces + Turborepo, TypeScript)

```
apps/
  web/          Next.js (App Router) — slopless-ui-skills.vercel.app: landing, registry, docs, gallery, benchmarks
packages/
  schema/       Zod schemas: skill.yaml, slopless.config.json
  compiler/     canonical → agent adapters
  cli/          `sloplessui` npm package (binary `slopless`)
  mcp/          MCP server                      (phase 2)
  audit/        static lint + visual audit      (phase 2–3)
  detect/       stack & agent detection
  evals/        benchmark runner                (phase 2)
  ui/           shared UI components for web (optional)
  tsconfig/     shared TS configs
skills/         skill content
presets/        aesthetic token sets
```

### Tech stack
- Node.js 22+, pnpm, Turborepo, TypeScript.
- Website: Next.js (App Router), Tailwind CSS, MDX for docs/skill pages.
- Validation: Zod. CLI: lightweight arg parser + prompts library, bundled with tsup.
- Later: Postgres (Neon/Supabase) for accounts/registries, Playwright for visual audits.
- Start static: skills served as versioned files/tarballs; add DB only when accounts arrive.

## 10. Rules for working in this repo

1. **Our own UI must be slopless.** The website is the product's proof; it must follow our own skills (no purple gradients, no emoji icons, real spacing scale, all states, accessible, both themes).
2. Skills stay short; detail goes in `references/`.
3. L2+ skills never duplicate L0 rules.
4. No hard-coded design values in skills — use design-profile tokens.
5. A skill change must not lower eval scores (once evals exist).
6. Keep agent-specific formats inside the compiler, never in skill sources.
7. Ship narrow and deep: few excellent skills > many shallow ones.

## 11. Business model

- **Free / open source:** foundations, platform, top framework skills, CLI, basic audit.
- **Pro:** all patterns/domains/presets, visual audit, fix mode, premium MCP content.
- **Team:** private registry, design-system → skills, PR checks, analytics, shared profiles.
- **Enterprise / services:** custom skill packs from a company's design system.

## 12. Non-goals (for now)

- Not a UI component library and not a code generator — we guide the user's own agent.
- Not a design tool replacing Figma.
- No accounts, payments or database in the MVP.
- No native simulator-based visual audits until later phases.

## 13. Glossary

- **Skill** — a packaged set of design rules/examples/checks an AI agent loads while coding.
- **Stack** — a bundle of skills for a project type (e.g. `ecommerce-flutter`).
- **Design profile** — per-project tokens + brief (`slopless.config.json`, `DESIGN.md`).
- **Target** — an AI agent format the compiler outputs to.
- **Slop score** — audit score measuring how "AI-generic" a UI looks.
- **Preset** — an aesthetic direction expressed as tokens + rules.
