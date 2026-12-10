---
name: pretty-ui-agent-skill
description: Clean, light-first product UI in the PrettyBills style - neutral greys, one brand blue used only for the main action, solid buttons with a hard bottom shadow, dense 13px app type, hairline-separated layouts, dot status pills and soft Motion blur-in entrances. Use when building SaaS dashboards, admin or finance apps, tables, settings, auth, pricing or landing pages with React or Next.js, Tailwind CSS and shadcn/ui, or when the user asks for a clean, friendly, "pretty" product UI.
---

# Pretty UI

Calm, dense, trustworthy product UI. Neutral surfaces carry the layout; the brand colour marks the one action that matters; numbers and states are always easy to read. Extracted from PrettyBills.

Read only what the task needs:

| Task | Read |
| --- | --- |
| Any screen | `references/tokens.md` |
| Buttons, inputs, pills, cards, tables, empty states, dialogs | `references/components.md` |
| App shell, list/detail pages, settings, landing, pricing, auth, footer | `references/layouts.md` |
| Entrances, hover, micro-interactions, hero backdrop | `references/motion.md` |

Code to copy: `examples/globals.css` (Tailwind v4 + shadcn tokens), `examples/button.tsx`, `examples/patterns.tsx`, `examples/ray-field.tsx`.

`DESIGN.md` or `slopless.config.json` in the project overrides brand colour, fonts and radius. Change the token, never the rule.

## Stack

Use these instead of hand-rolling. Install with `npx shadcn@latest add <name>`.

- **shadcn/ui** for every primitive (button, input, select, dialog, dropdown, table, tabs, sidebar, tooltip, chart). Restyle through tokens only.
- **lucide-react** for UI icons. `react-icons` only for brand logos (Google, GitHub, WhatsApp). One set per role.
- **motion** (`motion/react`) for animation. GSAP only for scroll-linked timelines.
- **Recharts** through shadcn `chart` for graphs.
- Effects from Aceternity UI or Magic UI: at most one per page, recoloured to `currentColor` at low opacity.

## Tokens at a glance

| Token | Value |
| --- | --- |
| Surfaces | shadcn neutral: `background`, `card`, `muted`, `border`, `foreground`, `muted-foreground` |
| Brand | `--brand #0061FF` to `--brand-deep #0D41E1`, shadow `--brand-shadow #0A2C9C` |
| Status | dot colours: emerald paid, sky sent, violet viewed, amber warning, red overdue, muted draft |
| Radius | `--radius: 0.625rem` (button and input `rounded-lg`, card `rounded-xl`, pill `rounded-full`) |
| Font | one UI family through `--font-ui` (default Geist), Geist Mono for codes and IDs |
| Type | 11 · 12 · **13** · 14 · 15 · 20/24 · 40 · 56-60px |
| Space | 4px grid: `gap-1.5`/`gap-2` inside controls, `px-4 py-3` cells, `px-6 py-7` pages |

## Hard rules

**Colour**
1. Neutral ramp for every surface, border and text. Brand blue only on the primary button, links, focus and the selected option.
2. One primary (brand) button per view. Everything else is `outline`, `ghost` or `secondary`.
3. Status is a 6px dot inside a neutral pill, or the number itself in red/emerald. Never tinted cards or coloured section backgrounds.
4. No gradients except: the primary button (brand to brand-deep), the hero ray backdrop, one soft glow on a featured pricing card, and a `from-muted/60` top wash on large empty states.
5. Never purple, pink or rainbow accents. Never colour for decoration.

**Type**
6. App UI is 13px (`text-[13px]`) with `font-medium` body; labels and notes `text-xs`; pills 11px.
7. Page title `text-xl sm:text-2xl font-semibold tracking-[-0.02em]`. Hero `text-[2.6rem] sm:text-6xl font-medium tracking-[-0.04em] leading-[1.05]`.
8. Hierarchy from size and `text-muted-foreground`, not extra weights. Max weights: 500 and 600.
9. Money, counts and dates use `tabular-nums`. IDs and codes use `font-mono`.
10. Fonts change in one place (`--font-ui`). Never set a font family on a component.

**Space and layout**
11. Every value on the 4px grid. No arbitrary `p-[13px]`, no stacked empty space: sections end where content ends.
12. App pages run full width beside a `16rem` sidebar under a `h-12` bar. No centred narrow column inside the app.
13. Group with hairlines (`border-b`, `divide-y`) before boxes. Never a bordered card inside a bordered card.
14. Marketing content: `max-w-6xl` (product shots `max-w-[1288px]`), `px-4 sm:px-6`.

**Surfaces and shadow**
15. Cards: `rounded-xl bg-card ring-1 ring-foreground/10`, no drop shadow.
16. The only strong shadow is the button's solid one: `0 2px 0 var(--brand-shadow)` plus a soft blue glow. Pressed: `translate-y-px`, shadow to `0 1px 0`.
17. Floating layers (popover, dialog, showcase window) use one soft shadow: `0 24px 48px -24px rgb(0 0 0 / .35)`.

**Components and states**
18. Controls are `h-8` (sm `h-7`, lg `h-9`), icons `size-4`, icon-to-text gap `gap-1.5`.
19. Every interactive element has hover, `focus-visible:ring-3 ring-ring/50`, active, disabled and loading states.
20. Empty states say what will appear and offer one primary action. Unavailable features show a `Soon` pill and muted text.
21. Selected options (theme, font, plan) get `ring-2 ring-brand` and a filled brand check in the corner.
22. Copy is short and concrete: "1 invoice · oldest 4 days late", not "Unlock insights".

**Motion**
23. Easing `[0.2, 0, 0, 1]`; 150-300ms for UI, 700ms for hero entrances. Animate `opacity`, `transform`, `filter` only.
24. Entrances rise 12px with `blur(8px)` to sharp, staggered 80ms. Wrap in `MotionConfig reducedMotion="user"`.
25. Hover feedback stays small: arrows nudge `translate-x-0.5`, rows tint `bg-muted/30`, buttons press 1px.

## Self-check

- [ ] One brand button per view; brand appears nowhere decorative
- [ ] Status shown as dots or coloured numbers, never coloured blocks
- [ ] App text 13px, titles tight, numbers tabular
- [ ] All spacing on the 4px grid; no nested bordered cards
- [ ] Only the button, floating layers and one featured card have shadows
- [ ] shadcn primitives and lucide icons used; no emoji icons
- [ ] Every state present, visible focus ring, reduced motion respected
- [ ] Works in light and dark, and at 375px wide
