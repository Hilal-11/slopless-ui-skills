# Devtool Noir — Tokens

All values are defaults. Project tokens in `slopless.config.json` override them. Implementation: `examples/tokens.css`.

## 1. Colour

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

## 2. Typography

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

## 3. Spacing (4px grid)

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

## 4. Radius

| Token         | Value | Use                                          |
| ------------- | ----- | -------------------------------------------- |
| `radius-xs`   | 4     | Inline code, small chips                     |
| `radius-sm`   | 6     | Badges, kbd, checkbox                        |
| `radius-md`   | 10    | Inputs, small buttons, menu items            |
| `radius-lg`   | 14    | Code blocks, callouts, window frames         |
| `radius-xl`   | 20    | Cards, bento tiles                           |
| `radius-2xl`  | 28    | Section panels, brand panel                  |
| `radius-full` | 9999  | Primary CTA, nav pill, status pills, avatars |

## 5. Elevation

No drop shadows in dark theme. Elevation levels:

| Level                      | Recipe                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| 0 — canvas                 | `canvas`                                                                                          |
| 1 — card                   | `surface-2` + `border-subtle`                                                                     |
| 2 — raised                 | `surface-3` + `border` + `highlight`                                                              |
| 3 — overlay (menu, dialog) | `surface-3` + `border` + `highlight` + `0 16px 48px rgba(0,0,0,0.6)` (only overlays get a shadow) |

Card top-edge sheen (optional, signature): a 1px horizontal gradient line `linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)` positioned at the top border.

## 6. Motion tokens

| Token           | Value                            |
| --------------- | -------------------------------- |
| `duration-fast` | 120ms (hover, press)             |
| `duration-base` | 200ms (menus, tabs)              |
| `duration-slow` | 400–600ms (section reveal)       |
| `ease-out`      | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `ease-in-out`   | `cubic-bezier(0.65, 0, 0.35, 1)` |

## 7. Breakpoints

`sm 640 · md 768 · lg 1024 · xl 1280`. Bento grids collapse to one column below `md`; nav collapses to a sheet below `lg`.
