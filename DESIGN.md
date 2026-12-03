# UI Design Instructions — Devtool Noir

> All AI agents working on this project MUST follow these UI rules for every screen and component.



A design language for technical products that should feel **precise, quiet and expensive**. The page is almost black and white; depth comes from surface steps and 1px borders, not shadows; colour is reserved for meaning (status, one accent, one hero moment); the product itself — code, terminals, logs, dashboards — is the illustration.

This file contains everything: the rules first, then the reference sections below (tokens, components, sections, motion, mobile).

| Task                                                             | Read                                                               |
| ---------------------------------------------------------------- | ------------------------------------------------------------------ |
| Any UI in this style                                             | `references/tokens.md` (colours, type, spacing, radius, elevation) |
| Buttons, nav, badges, cards, code/terminal windows, tabs, footer | `references/components.md`                                         |
| Landing page, docs, pricing, dashboard layouts                   | `references/sections.md`                                           |
| Animations, scroll effects, hero art                             | `references/motion.md`                                             |
| React Native, Flutter, SwiftUI, Compose                          | `references/mobile.md`                                             |

Ready-to-use code: `examples/tokens.css` (Tailwind CSS v4 theme) and `examples/components.tsx` (React).

If the project has `slopless.config.json` or `DESIGN.md`, its tokens (accent, fonts, radius) **override** the defaults here. Keep the rules; change the values.

## Principles

1. **Monochrome first, colour is a signal.** 95% of pixels are neutral. Colour appears only for: the single brand accent, status (success/info/warning/danger), and at most one hero moment per page.
2. **Show the product, not decoration.** Illustrate with real-looking UI: code windows, terminal sessions, log streams, dashboards, workflow graphs, API responses. No stock illustrations, blobs or abstract 3D shapes unless they are the brand's one signature object.
3. **Depth through layers, not shadows.** Canvas → surface → raised surface, each separated by a hairline border and a faint top highlight.
4. **Typographic contrast does the work.** Huge, tight display headline; calm, readable body; monospace for anything technical (commands, IDs, stats, eyebrows).
5. **Generous, rhythmic space.** Few elements per screen, large section gaps, strict 4px spacing grid.
6. **Developer-honest copy.** Short, concrete, verifiable. Show the command, the code, the real number.

## Hard rules

### Colour

1. MUST use the neutral ramp from `tokens.md` for canvas, surfaces, borders and text. Canvas is near-black (`#000`–`#0a0a0a`), never mid-grey, never navy, never purple-tinted.
2. MUST use exactly **one** brand accent. Use it for: focus rings, links, the active state, one highlighted word or panel. NEVER more than ~5% of the viewport.
3. Primary CTA is **inverted neutral** (near-white fill, near-black text) by default — not the accent colour.
4. Status colours (green/blue/amber/red/violet) appear ONLY as small tinted badges, dots or icons: tinted background at ~12% alpha + full-strength text. Never as large fills.
5. NEVER: purple→pink gradients, rainbow gradients, neon glows on multiple elements, coloured shadows, gradient borders on every card.
6. Allowed gradients: (a) text fading from `text` to `text-muted` on display headings, (b) one radial accent glow or brand panel per page, (c) hairline highlight along a card's top edge, (d) fade-to-canvas masks on overflowing mockups.

### Typography

7. MUST use three families max: **display** (editorial serif _or_ tight grotesk), **sans** for UI/body, **mono** for technical text. Pick one display style per product and keep it.
8. Display headings: 56–88px desktop / 40–48px mobile, weight 400–500 for serif or 600–700 for grotesk, line-height 1.0–1.1, letter-spacing −0.02em to −0.04em, `text-wrap: balance`. Max 2–3 lines.
9. Body: 16–18px, line-height 1.6, `text-muted` colour, max 60–65ch. Never body text in pure white.
10. Mono MUST be used for: commands, code, IDs, URLs, keyboard shortcuts, stats/metrics, eyebrow labels (UPPERCASE, 12–13px, tracking 0.08em). Mono MAY be used for short card descriptions as a deliberate brand choice — then use it consistently.
11. NEVER use more than 2 weights in one component. Hierarchy comes from size and colour (`text` vs `text-muted` vs `text-subtle`), not bold everywhere.

### Surfaces, borders, radius

12. Every card/panel = surface colour + 1px border at 6–10% white + optional inset top highlight. NO drop shadows on dark backgrounds (they are invisible and muddy).
13. Radius follows hierarchy: badge/kbd 6, input/button-sm 10, code block/callout 12–14, card 16–20, section panel 24–32, primary CTA and nav pill = full. Nested radius = outer radius − padding.
14. NEVER nest a bordered card inside a bordered card. Inner groupings use a surface step or a divider instead.

### Layout

15. Container max-width 1200–1280px, side padding 24px (mobile 16–20px). Section vertical padding 96–160px desktop, 64–96px mobile.
16. Hero: asymmetric (copy left, product/visual right) OR centred statement — never the generic "centred headline + 3 icon cards" by default.
17. Feature sections use **bento grids** (mixed 2/3 + 1/3, 1/2 + 1/2) where each tile contains a real UI mockup, then icon + title + 1–2 line description + "Learn more →" link below it.
18. Logos/integrations: monochrome (`text-subtle`, full colour only on hover), even optical size, single row or tight grid.

### Components & content

19. Code/terminal mockups use window chrome: three muted dots (not red/yellow/green by default), a title or language tab, a copy button. Syntax colours stay muted and few (keywords, strings, comments).
20. Icons: ONE outline set (e.g. Lucide), stroke 1.5, 16–20px, colour `text-muted`. NEVER emoji as icons.
21. Every interactive element MUST have hover, active, focus-visible (2px accent ring with 2px offset), disabled and loading states.
22. Copy: no fake metrics, no "Unlock the power of", no "Revolutionize". Real numbers or none. Prefer verbs + concrete nouns: "Send email with one API call."
23. Respect `prefers-reduced-motion` for every animation (see `motion.md`).
24. Contrast: body text ≥ 4.5:1 against its surface; `text-subtle` only for non-essential metadata.

## Make it yours (avoid becoming a clone)

This style is popular — copying it literally produces a new kind of slop. Always:

- Choose the product's own **accent** (not default red/blue/green) and own **display font**.
- Choose **one signature element** and use it consistently: a 3D object, a starfield, a brand-colour panel, a cursor-follow CTA, an ASCII motif, a grid pattern. Only one.
- Use the product's real UI and real commands in mockups. NEVER copy logos, illustrations, copy or exact layouts from existing sites.

## Self-check before finishing

- [ ] Canvas near-black; ≤ 1 accent; status colours only in small badges
- [ ] No drop shadows; layers separated by surface steps + hairline borders
- [ ] Display heading is large, tight, balanced; body is muted and ≤ 65ch
- [ ] Technical content (commands, stats, eyebrows) is monospace
- [ ] At least one real product mockup (code, terminal, dashboard) — no decorative blobs
- [ ] No nested bordered cards; radius follows hierarchy
- [ ] Spacing values all on the 4px scale; sections ≥ 96px apart on desktop
- [ ] All interactive states present; visible focus ring
- [ ] Animations respect reduced motion
- [ ] Works at 375px width with no horizontal scroll
- [ ] Copy is concrete; no invented numbers

---

## Devtool Noir — Tokens

All values are defaults. Project tokens in `slopless.config.json` override them. Implementation: `examples/tokens.css`.

### 1. Colour

### Neutral ramp (dark — primary theme)

| Token           | Value                                      | Use                                                        |
| --------------- | ------------------------------------------ | ---------------------------------------------------------- |
| `canvas`        | `#000000` (or `#0a0a0a` for a softer feel) | Page background                                            |
| `surface-1`     | `#0a0a0a`                                  | Sections that sit on canvas, sidebars                      |
| `surface-2`     | `#111113`                                  | Cards, code blocks, inputs                                 |
| `surface-3`     | `#18181b`                                  | Raised panels, section panels, popovers, secondary buttons |
| `surface-4`     | `#222225`                                  | Hover state of surfaces, active nav item                   |
| `border-subtle` | `rgba(255,255,255,0.06)`                   | Card borders on canvas, dividers                           |
| `border`        | `rgba(255,255,255,0.10)`                   | Inputs, buttons, window frames                             |
| `border-strong` | `rgba(255,255,255,0.16)`                   | Hover borders, focused inputs (with ring)                  |
| `highlight`     | `inset 0 1px 0 rgba(255,255,255,0.06)`     | Top-edge highlight on raised surfaces                      |
| `text`          | `#ededed`                                  | Headings, primary text                                     |
| `text-strong`   | `#fafafa`                                  | Display headings, primary button fill                      |
| `text-muted`    | `#a1a1a1`                                  | Body copy, descriptions, nav links                         |
| `text-subtle`   | `#737373`                                  | Metadata, placeholders, inactive tabs, logo strips         |
| `text-disabled` | `#525252`                                  | Disabled labels                                            |

Rule: pick `canvas = #000` **or** `#0a0a0a` and shift the surface ramp so each step stays ~4–7% lighter than the previous one.

### Neutral ramp (light — secondary theme)

| Token           | Value              |
| --------------- | ------------------ |
| `canvas`        | `#ffffff`          |
| `surface-1`     | `#fafafa`          |
| `surface-2`     | `#f4f4f5`          |
| `surface-3`     | `#ececee`          |
| `surface-4`     | `#e4e4e7`          |
| `border-subtle` | `rgba(0,0,0,0.06)` |
| `border`        | `rgba(0,0,0,0.10)` |
| `border-strong` | `rgba(0,0,0,0.16)` |
| `text`          | `#171717`          |
| `text-strong`   | `#0a0a0a`          |
| `text-muted`    | `#525252`          |
| `text-subtle`   | `#737373`          |

In light theme, the primary button inverts too (near-black fill, white text). A very soft shadow (`0 1px 2px rgba(0,0,0,0.04)`) is allowed on cards in light theme only.

### Accent (one per product)

Default accent if the project defines none: `#3b82f6` (link-blue). Recommended alternatives — pick one, never mix:

| Mood                  | Accent                                                           |
| --------------------- | ---------------------------------------------------------------- |
| Calm / infrastructure | `#3b82f6` blue                                                   |
| Bold / framework      | `#e11d48` crimson                                                |
| Growth / runtime      | `#22c55e` green                                                  |
| Warm / creative       | `#f97316` orange                                                 |
| AI / research         | `#a78bfa` soft violet (as accent only, never as a pink gradient) |

Derived: `accent-hover` = accent lightened 8%; `accent-soft` = accent at 12% alpha (badge/selection backgrounds); `ring` = accent at 60–100%.

### Status (badges, dots, icons only)

| Token     | Text      | Background (12% alpha)   | Example label                     |
| --------- | --------- | ------------------------ | --------------------------------- |
| `success` | `#4ade80` | `rgba(34,197,94,0.12)`   | Delivered, Completed, Operational |
| `info`    | `#60a5fa` | `rgba(59,130,246,0.12)`  | Opened, Queued                    |
| `warning` | `#facc15` | `rgba(234,179,8,0.12)`   | Complained, Degraded              |
| `danger`  | `#f87171` | `rgba(239,68,68,0.12)`   | Bounced, Failed                   |
| `neutral` | `#a1a1a1` | `rgba(255,255,255,0.06)` | Draft, Skipped                    |
| `violet`  | `#c4b5fd` | `rgba(139,92,246,0.12)`  | Clicked, Beta                     |

### Brand panel (optional signature)

One large rounded panel filled with the accent as a radial gradient, used for a hero or a single showcase section:

```css
background:
  radial-gradient(
    120% 80% at 0% 0%,
    color-mix(in oklab, var(--accent) 90%, white 10%) 0%,
    transparent 60%
  ),
  radial-gradient(
    100% 100% at 100% 100%,
    color-mix(in oklab, var(--accent) 60%, black 40%) 0%,
    transparent 70%
  ),
  color-mix(in oklab, var(--accent) 35%, black 65%);
```

Text on the panel is `#fff` / `rgba(255,255,255,0.75)`. Content inside it (screenshots, cards) uses translucent dark glass: `rgba(0,0,0,0.35)` + `1px rgba(255,255,255,0.12)` border + `backdrop-filter: blur(12px)`.

### 2. Typography

### Families

| Role                  | Recommended (free)                                     | Fallback                       |
| --------------------- | ------------------------------------------------------ | ------------------------------ |
| `display` — editorial | Instrument Serif, Newsreader, Fraunces (opsz high)     | `ui-serif, Georgia`            |
| `display` — grotesk   | Geist, Manrope, Inter Tight, General Sans              | `ui-sans-serif`                |
| `sans` (UI/body)      | Geist, Inter, Manrope                                  | `ui-sans-serif, system-ui`     |
| `mono`                | Geist Mono, JetBrains Mono, Commit Mono, IBM Plex Mono | `ui-monospace, SFMono-Regular` |

Choose display-serif for a calm, premium product; display-grotesk for an energetic, engineering-led product.

### Scale (desktop → mobile)

| Token     | Size / line-height    | Weight                  | Tracking | Notes                              |
| --------- | --------------------- | ----------------------- | -------- | ---------------------------------- |
| `display` | 80/1.02 → 44/1.05     | serif 400 · grotesk 650 | −0.035em | `clamp(2.75rem, 6vw + 1rem, 5rem)` |
| `h1`      | 56/1.08 → 36/1.1      | 600                     | −0.03em  | Section titles, page titles        |
| `h2`      | 40/1.12 → 30/1.15     | 600                     | −0.025em |                                    |
| `h3`      | 24/1.25 → 20/1.3      | 600                     | −0.015em | Card titles in large bento         |
| `title`   | 20/1.35               | 500                     | −0.01em  | Feature card titles                |
| `body-lg` | 18/1.6                | 400                     | 0        | Hero subtitle                      |
| `body`    | 16/1.6                | 400                     | 0        |                                    |
| `small`   | 14/1.5                | 400–500                 | 0        | Nav links, buttons, card body      |
| `caption` | 13/1.45               | 400                     | 0        | Metadata, footer links             |
| `eyebrow` | 12/1.3 mono UPPERCASE | 500                     | 0.08em   | Section labels, stat labels        |
| `code`    | 13–14/1.7 mono        | 400                     | 0        | Code blocks, terminals             |

Display headings may use a vertical text gradient: `background: linear-gradient(180deg, var(--text-strong) 30%, var(--text-subtle)); -webkit-background-clip: text; color: transparent;`.

### 3. Spacing (4px grid)

`0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160`

| Context                   | Value                                       |
| ------------------------- | ------------------------------------------- |
| Inline icon ↔ label       | 6–8                                         |
| Button padding            | 10×16 (sm), 12×20 (md), 14×24 (lg)          |
| Card padding              | 24 (sm), 32 (md), 40 (lg)                   |
| Grid gap (bento)          | 16–24                                       |
| Title ↔ description       | 8–12                                        |
| Heading ↔ section content | 48–64                                       |
| Section padding Y         | 128–160 desktop, 80–96 tablet, 64–80 mobile |
| Container                 | max 1200–1280, padding-x 24 (mobile 20)     |

### 4. Radius

| Token         | Value | Use                                          |
| ------------- | ----- | -------------------------------------------- |
| `radius-xs`   | 4     | Inline code, small chips                     |
| `radius-sm`   | 6     | Badges, kbd, checkbox                        |
| `radius-md`   | 10    | Inputs, small buttons, menu items            |
| `radius-lg`   | 14    | Code blocks, callouts, window frames         |
| `radius-xl`   | 20    | Cards, bento tiles                           |
| `radius-2xl`  | 28    | Section panels, brand panel                  |
| `radius-full` | 9999  | Primary CTA, nav pill, status pills, avatars |

### 5. Elevation

No drop shadows in dark theme. Elevation levels:

| Level                      | Recipe                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| 0 — canvas                 | `canvas`                                                                                          |
| 1 — card                   | `surface-2` + `border-subtle`                                                                     |
| 2 — raised                 | `surface-3` + `border` + `highlight`                                                              |
| 3 — overlay (menu, dialog) | `surface-3` + `border` + `highlight` + `0 16px 48px rgba(0,0,0,0.6)` (only overlays get a shadow) |

Card top-edge sheen (optional, signature): a 1px horizontal gradient line `linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)` positioned at the top border.

### 6. Motion tokens

| Token           | Value                            |
| --------------- | -------------------------------- |
| `duration-fast` | 120ms (hover, press)             |
| `duration-base` | 200ms (menus, tabs)              |
| `duration-slow` | 400–600ms (section reveal)       |
| `ease-out`      | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `ease-in-out`   | `cubic-bezier(0.65, 0, 0.35, 1)` |

### 7. Breakpoints

`sm 640 · md 768 · lg 1024 · xl 1280`. Bento grids collapse to one column below `md`; nav collapses to a sheet below `lg`.

---

## Devtool Noir — Components

Specs use tokens from `tokens.md`. React/Tailwind versions: `examples/components.tsx`.

### Buttons

| Variant                 | Recipe                                                                                                         | Use                                                                                     |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **Primary**             | `text-strong` fill, `canvas` text, radius full, h 40 (lg 44), px 20, 14–15px/500; optional trailing arrow icon | One per view: "Get started"                                                             |
| **Primary-dark** (alt.) | `surface-3` fill, `border`, `highlight`, `text-strong` text, radius 12                                         | Use instead of Primary when the brand is ultra-dark; pick one primary style per product |
| **Secondary**           | `surface-3` fill (or transparent + `border`), `text`                                                           | "Talk to sales", "Log in"                                                               |
| **Ghost / link**        | No fill, `text-muted` → `text` on hover, optional leading icon                                                 | "Setup prompt", "GitHub"                                                                |
| **Link-accent**         | `accent` text + `›` chevron that moves 2px right on hover                                                      | "Learn more ›" inside cards                                                             |
| **Icon**                | 32–36 square, radius 8–10, `text-muted`, hover `surface-4`                                                     | Copy, theme toggle, socials                                                             |

States: hover = lighten fill ~6% (primary: `#fff` → `#e5e5e5`), active = scale 0.98, focus-visible = 2px `ring` + 2px offset (offset colour = canvas), disabled = 40% opacity + no pointer, loading = spinner replaces icon, width locked.

### Navigation bar

- Height 64. Sticky. At top: transparent. After 8px scroll: `canvas` at 70% + `backdrop-blur(12px)` + bottom `border-subtle`.
- Left: wordmark (20–24px tall). Centre (or left-aligned after logo): links 14px/500 `text-muted` → `text` on hover, dropdown chevron 12px. Right: "Log in" (ghost/secondary) + primary CTA (sm).
- Optional: GitHub star count (`icon + 50K` in `text-muted`), placed before auth buttons.
- **Floating pill variant**: nav inside a rounded-full (or radius 24) container with `border` and translucent fill, inset 16–24px from the top.
- Dropdowns: mega-menu panel `surface-3`, radius 16, padding 8; items have icon (20) + title (14/500) + description (13 `text-muted`); hover `surface-4`.
- Mobile (< lg): logo + menu button; opens full-height sheet with large (18px) links and CTAs pinned at bottom.

### Badges & pills

- **Status badge**: h 22, px 8, radius 6, 12px/500, status text colour on 12% tinted background. Optional 6px dot before the label.
- **Announcement pill** (above hero headline or beside it): radius full, `border`, `surface-2`, padding 4/4/4/4, contains a small inner chip ("New", accent dot) + text 13px `text-muted` + `→`. Whole pill is a link.
- **Eyebrow**: mono 12px UPPERCASE tracking 0.08em `text-subtle`, optional leading icon or 6px accent square.

### Cards

- **Feature card (bento tile)**: `surface-2` (or transparent with `border-subtle`), radius 20, overflow hidden. Top 55–65%: product mockup area, often bleeding off the edges with a bottom fade mask to the card colour. Bottom: padding 32, icon (20, `text-muted`) → 16 → title (`title`) → 8 → description (`small`, `text-muted`, max 2 lines) → 16 → link-accent.
- **Section panel**: a large rounded container (radius 28, `surface-1`/`surface-3`) that groups an entire section on canvas — gives the page a "stacked sheets" rhythm. Max one level; never put bordered cards inside with the same radius.
- **Stat block**: mono label `text-subtle` + mono value `text` aligned on a baseline, e.g. `Monthly downloads   107,002,724`. Right-aligned table of 2–4 rows, or inline row separated by dots.

### Window chrome (mockups)

- Frame: `surface-2`, `border`, radius 14, overflow hidden.
- Title bar: h 36–40, padding-x 14, three 10px dots in `rgba(255,255,255,0.15)` gap 6; optional centred title (13 `text-subtle`) or right-side language select + copy icon.
- Body: padding 20, mono 13/1.7.
- Variants:
  - **Terminal**: prompt `$` in `text-subtle`, command in `text`, output in `text-muted`, success line with status-green check icon; blinking block caret.
  - **Code window**: line numbers optional in `text-disabled`; syntax: keywords `text`, identifiers `#e5e5e5`, strings accent or `#a5d6a7`-like muted green, comments `text-subtle`. Max 3 syntax colours.
  - **Log stream**: rows `HTTP 200: { "id": "…" }` fading out (opacity steps 1 → 0.2) toward the bottom.
  - **Data table / activity feed**: compact rows (h 40), avatar/icon 24, status badge, relative time right-aligned `text-subtle`.
- Overflowing mockups: mask the bottom/right with `mask-image: linear-gradient(to bottom, #000 70%, transparent)`.

### Code block (docs)

`surface-2`, `border`, radius 12, padding 16/20, mono 13–14. Top-right actions: copy (icon button) and optional "ask AI"/"open in" icon. Header tab variant: "Terminal" label with icon left, "Copy" right, separated by `border-subtle`. Inline code: `surface-3`, radius 4, padding 2/6, 0.9em.

### Inputs & search

- Input: h 40, `surface-2`, `border`, radius 10, padding-x 12, placeholder `text-subtle`; focus = `border-strong` + 2px accent ring.
- Search trigger: looks like an input with leading search icon, placeholder "Search…" and trailing `kbd` hints (`Ctrl` `K`).
- `kbd`: mono 11–12, h 20, px 6, radius 6, `border`, `surface-3`, `text-muted`.
- Copyable field: mono URL/command + copy icon inside a bordered pill (e.g. `https://mcp.example.com/mcp ⧉`).

### Tabs

- **Segmented** (inside mockups/cards): container `surface-3` radius 10 padding 2; active item `canvas`/`surface-1` fill + `text`, inactive `text-muted`.
- **Feature carousel tabs**: 3 columns of title + description; active column full opacity, others 40%; a 1px track under each with an accent/white progress bar filling over ~6s, auto-advancing (pause on hover, respect reduced motion).
- **Underline tabs** (dashboards): 14/500, active = `text` + 2px bottom bar `text-strong`.

### Callout

`surface-2`, `border`, radius 14, padding 16/20, leading info icon (16, `text-muted`), 14–15px text; links underlined with `text-subtle` underline colour. Variants tint the icon only (info/warning/danger).

### Docs sidebar & TOC

- Sidebar 260–280 wide, `canvas`/`surface-1`, right `border-subtle`. Group headings 13–14/600 `text`; items 14 `text-muted`, h 32, radius 8, padding-x 12; active = `surface-4` fill + `text`; nested items show a chevron.
- Right TOC: "On this page" title with icon, items 13–14 `text-subtle`, active = `text` + 1px left bar `text-strong`.
- Bottom-of-sidebar theme switcher: segmented control with system/light/dark icons.

### Logo & integration strip

- Mono eyebrow above: `TRUSTED IN PRODUCTION BY:` (or a short sentence).
- Logos 24–32px tall, `text-subtle` / grayscale, 40–48 gap, centred. On hover: full colour or `text`.
- Integration grid: 6-column grid of 32px monochrome tech icons, generous 32–40 gaps, optional tooltip with name.
- "Works with any agent you use": a row of 5–7 small monochrome agent icons under a demo.

### Footer

- Top: optional compliance/trust row (icon + label, 13 `text-muted`) above a `border-subtle` divider.
- Grid: brand column (logo, newsletter label as eyebrow, 1-line pitch, small subscribe button) + 4–5 link columns. Column heading 14/600 `text`; links 13–14 `text-muted`, 12px row gap.
- Bottom bar: `© year Company` `text-subtle` · status link with green dot "All systems operational" · social icons (16, `text-subtle`) · theme select.

### Big cursor CTA (optional signature)

A 160–200px white circle with "Check it out" (16/500, black) that follows the pointer over a showcase panel. Desktop + fine pointer only; hidden for touch and reduced motion; always also provide a normal visible link.

---

## Devtool Noir — Page Layouts

Build pages from these sections. A landing page uses 6–9 of them; never all. Alternate dense sections (bento, demo) with quiet ones (statement, logos) to create rhythm.

### Landing page

### 1. Hero — pick ONE variant

**A. Editorial split** (calm, premium)

- 12-col grid: copy in cols 1–6, visual in cols 7–12; vertical centre; min-height ~80vh.
- Display headline (serif or grotesk, 2–3 lines, optional vertical text gradient) → 24 → subtitle `body-lg` `text-muted`, 2 lines max → 32 → primary CTA + ghost action (e.g. copy-able "Setup prompt" or `npx` command).
- Visual: the brand's single signature object (monochrome 3D render, product screenshot in a window frame), with one soft diagonal light beam or vignette. No colour except one subtle accent reflection.

**B. Three-column** (infrastructure / platform)

- Headline + CTAs left (cols 1–4), centred brand mark or product visual with a radial particle/line burst (cols 5–8), announcement pill + 3-line description right (cols 9–12).
- Below: mono eyebrow + logo/app-icon strip.

**C. Brand panel** (framework / bold)

- Entire hero inside an accent brand panel (radius 28, inset 24–32 from viewport edges) with a floating pill nav inside it.
- Row of 3 glass cards with product screenshots + title + mono description; centred CTA pair; mono stat table bottom-right.

**D. Centred statement + terminal** (CLI / SDK)

- Centred display headline (max 14 words), subtitle, then a large terminal window showing install + first command with real output.

Mobile: stack copy → CTAs → visual; reduce display to 40–48px; visuals may crop but never shrink below legibility.

### 2. Social proof strip

Mono eyebrow + monochrome logos (see components). Real customers only; otherwise skip the section.

### 3. Mission / intro paragraph

Left-aligned 18–20px `text-muted` paragraph, 2–3 lines, max 720px, with one _italic_ or `text` emphasis. Sits right before the bento.

### 4. Feature bento

- Grid 12 cols, gap 16–24. Patterns: `[6][6]`, `[8][4]`, `[4][4][4]`, `[7][5]`.
- Each tile = mockup area + icon/title/description/link (see Feature card).
- Mockups show real interactions: send form with status, event timeline with status badges and timestamps, API response log, workflow step indicator, metrics chart.
- 2–3 rows max per section; section title above, centred or left, h1/h2 with optional gradient.

### 5. Agent / API demo (two windows)

- Centred h1 ("Full control through MCP"-style: what + how) + 1-line subtitle + CTA pair (primary-dark "Connect your agent ›" + copy-able endpoint pill).
- Two window mockups side by side connected by a thin line with a small node icon in the middle: left = agent/terminal conversation with a tool call, right = resulting product UI (table with status badges updating).
- Below: "Works with any agent you use" + monochrome icon row.

### 6. Stack / SDK section

- Left: eyebrow with icon (`</> Developer-first`), h1 headline (gradient), paragraph, 6×4 grid of monochrome language/framework icons.
- Right: overlapping composition — a light "preview" card (e.g. rendered email/app screen) with a dark code window overlapping its bottom-right, code window has language select + copy.

### 7. Workflow / product showcase panel

- Section panel (radius 28, `surface-3`) with centred h2 (2 lines), short paragraph, "Learn more ›".
- Inside: large dashboard mockup (sidebar + header + workflow graph of pill nodes connected by 1px lines, with status icons). Fade bottom edge into the panel.

### 8. Statement / manifesto

- Full-width canvas, optional sparse starfield (1px dots, 10–20% opacity).
- One sentence at 64–96px, grotesk, revealed word-by-word or letter-by-letter from `text-disabled` to `text-strong` as the user scrolls (see `motion.md`).

### 9. Tabbed feature carousel

- Brand panel or section panel with big centred title (64–80px) + 1-line mono description, a large interactive screenshot, and underneath 3 tab columns with progress bars (see Tabs).

### 10. Stats

Mono label/value rows or a 3–4 column row of big numbers (40–56px grotesk) with mono labels. Only real, sourced numbers.

### 11. Final CTA

Short h1 (≤ 6 words), one sentence, primary + secondary CTA, optional signature object repeated small. Plenty of space (≥ 160px around).

### 12. Footer

See components → Footer.

### Docs layout

```
┌ header 56–64: logo · section tabs (Documentation / Guides / API Reference) · theme · Sign in · Get started
├ sidebar 260–280 │ content max 720–760 │ TOC 220
│ search (⌘K)     │ breadcrumb eyebrow   │ "On this page"
│ ask-AI icon     │ h1 + lead paragraph  │ active item with left bar
│ groups/items    │ callout, h2 sections,│
│ theme switcher  │ code blocks w/ copy  │
└─────────────────┴──────────────────────┴───────────
```

- Page header actions: "Copy page" split button (copy markdown / open in AI).
- Floating "Ask a question" input pinned bottom-centre of the content column (`surface-2`, `border`, radius 14, `kbd` hint).
- Docs home: 2×N grid of quick-start cards — some are terminal cards (`npx create-…` + Copy), others are accent-tinted cards (subtle accent gradient bg + illustration + pill CTA). Max 3 accent tints on one page, each a different muted hue.

### Pricing

- 3 tiers in a row, `surface-2` cards radius 20; recommended tier gets `border-strong` + small accent badge, not a different background colour.
- Price: 40–48px grotesk; period `text-subtle`. Feature list with 16px check icons in `text-muted`.
- Comparison table below: sticky header, mono for limits/quotas, `border-subtle` row dividers.

### Dashboard / app

- Sidebar 240: org switcher at top (select with avatar), grouped nav with mono eyebrow group labels (PROJECT, DEVELOP, DEPLOY), icon 16 + label 14, active = `surface-4`.
- Content: breadcrumb (`Workflows > Release iOS`), page title 20–24/600 + mono subtitle (file name), action buttons right ("Re-run" secondary).
- Summary row: 3–5 label/value pairs (label 12 `text-subtle`, value 14 `text` with status icon).
- Tabs (underline/segmented) → content cards. Tables: h 44 rows, `border-subtle` dividers, status badges, mono IDs, relative times.
- Empty states: icon in a 40px `surface-3` square, title, one sentence, primary action. Loading: skeletons in `surface-3` with shimmer.

---

## Devtool Noir — Motion & Hero Art

Motion here is **slow, precise and sparse**. One ambient effect per page, micro-interactions everywhere else. Everything must degrade to a static, fully readable page under `prefers-reduced-motion: reduce`.

### Micro-interactions

| Element              | Effect                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------- |
| Buttons              | fill/border transition 120ms; press scale 0.98; trailing arrow translates 2px on hover            |
| Links "Learn more ›" | chevron translates 2px; colour shift                                                              |
| Cards                | border `border-subtle` → `border` and mockup inside shifts up 4px over 200ms. No card lift/shadow |
| Copy buttons         | icon swaps to check for 1.5s, `aria-live` "Copied"                                                |
| Nav                  | background/blur fades in after scroll over 200ms                                                  |
| Menus/dialogs        | opacity + 4px translate/scale 0.98 → 1, 160–200ms ease-out                                        |

### Section reveal

Elements fade in with 8–12px upward translate, 500ms ease-out, staggered 60–80ms, triggered once at ~20% visibility (IntersectionObserver or CSS `animation-timeline: view()`). Never animate body text letter by letter except in the statement section.

### Signature effects (choose at most ONE per page)

1. **Scroll text reveal (statement)** — split sentence into words/chars; each goes from `text-disabled` to `text-strong` as scroll progress passes it. Use CSS scroll-driven animations where supported, JS fallback. Reduced motion: render fully in `text-strong`.
2. **Starfield** — canvas of 1px dots at 8–20% opacity, very slow drift or twinkle (opacity 0.1 ↔ 0.4 over 3–6s). ≤ 150 dots; pause when off-screen.
3. **Radial burst** — thin lines and dots radiating from a centred brand mark, slowly rotating (60s per turn) or pulsing. SVG, not video.
4. **Light beam** — a single diagonal soft gradient streak (`linear-gradient` at ~-20deg, white 4–6% opacity, blurred 60px) slowly sweeping across the hero over 8–12s.
5. **3D object** — one monochrome, matte/metal object (render or Spline/Three.js) gently rotating; must be lazy-loaded with a static poster image.
6. **Cursor-follow CTA** — see components. Fine pointer only.
7. **Typing terminal** — command types at ~35ms/char, output appears line by line; loops with a pause ≥ 4s, or runs once.
8. **Live feed** — rows in a log/table mockup appear every 2–3s with status badge transition (Queued → Delivered).

### Performance & accessibility

- Animate only `opacity` and `transform` (and `background-position` for beams).
- `@media (prefers-reduced-motion: reduce)` → disable ambient effects, auto-advancing carousels and typing; show final state.
- Auto-advancing tabs/carousels must have pause on hover/focus and visible controls.
- Ambient canvases: `aria-hidden="true"`, `pointer-events: none`, stop on `visibilitychange`.

---

## Devtool Noir — Mobile & Native

Apply the same language on native apps while respecting each platform's conventions. Tokens stay identical; only implementation and a few patterns change.

### Universal mobile rules

- Dark theme default, follow system appearance if the app supports light.
- Canvas `#000` (OLED friendly) or `#0a0a0a`; lists/cards on `surface-2`; grouped sections on `surface-1`.
- Touch targets ≥ 44pt (iOS) / 48dp (Android). Primary button full-width at bottom of forms/sheets, height 48–52, radius full or 12.
- Display type scaled: screen titles 28–34, section titles 20–22, body 16–17, captions 13.
- Mono for IDs, logs, tokens, metrics. Status badges same recipe as web.
- No hover states — use pressed states (opacity 0.7 or surface step) and haptics for confirmations.
- Reduced motion → no ambient effects.

### React Native / Expo

- Put tokens in a `theme.ts` object (`colors`, `radius`, `space`, `font`) and consume via `StyleSheet` or NativeWind classes mapped to the same names.
- Borders: `borderWidth: StyleSheet.hairlineWidth`, `borderColor: 'rgba(255,255,255,0.10)'`.
- Fonts via `expo-font` (display + sans + mono). Use `Pressable` with pressed style; `expo-haptics` on success.
- Sheets: `@gorhom/bottom-sheet` or native modal presentation; background `surface-3`, top radius 20, grabber 36×4 `border-strong`.

### Flutter

- Define a `ThemeData` with `ColorScheme.dark(surface: surface2, onSurface: text, primary: textStrong, onPrimary: canvas, secondary: accent, outline: border)`, `scaffoldBackgroundColor: canvas`.
- Register tokens as a `ThemeExtension<DevtoolNoirTokens>` (surfaces 1–4, text-muted/subtle, status colours, radius).
- Cards: `Container` with `BoxDecoration(color: surface2, borderRadius: 20, border: Border.all(color: border, width: 1))` — no `elevation`.
- Text: `TextTheme` with display/headline/title/body/label mapped to the scale; `GoogleFonts` for the three families.

### SwiftUI (iOS)

- Colors in an Asset Catalog or a `Color` extension (`.canvas`, `.surface2`, `.textMuted`…); support light/dark variants.
- Respect HIG: large navigation titles in display font are allowed (`.toolbarTitleDisplayMode(.large)` with custom font sparingly), standard tab bar, sheets with `.presentationDetents`.
- Cards: `RoundedRectangle(cornerRadius: 20, style: .continuous).fill(.surface2).overlay(RoundedRectangle(...).stroke(.border, lineWidth: 1))`.
- Use SF Symbols (outline, `.regular` weight) instead of a web icon set; mono via `.monospaced()` design.
- Dynamic Type must work: use `relativeTo:` custom fonts.

### Jetpack Compose (Android)

- `darkColorScheme(background = canvas, surface = surface2, surfaceVariant = surface3, onSurface = text, onSurfaceVariant = textMuted, primary = textStrong, onPrimary = canvas, tertiary = accent, outline = border, outlineVariant = borderSubtle)`.
- Keep Material 3 components and behaviours (ripple, edge-to-edge, predictive back) but restyle: `CardDefaults.outlinedCardColors`, `BorderStroke(1.dp, border)`, tonal elevation 0.
- Shapes: `Shapes(small = 10.dp, medium = 14.dp, large = 20.dp, extraLarge = 28.dp)`.
- Material Symbols Outlined for icons.

### Mobile patterns

- **Onboarding**: one screen per idea, display headline + muted line + a product mockup (terminal, status card); progress as small dots; primary CTA bottom.
- **Home/dashboard**: header with title + avatar, summary row of mono metrics, list of rows with status badges and relative time.
- **Detail**: large title, mono ID with copy action, key/value section on `surface-2`, activity timeline with status icons on a 1px vertical line.
