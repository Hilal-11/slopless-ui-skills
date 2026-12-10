# Devtool Noir — Components

Specs use tokens from `tokens.md`. React/Tailwind versions: `examples/components.tsx`.

## Buttons

| Variant                 | Recipe                                                                                                         | Use                                                                                     |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **Primary**             | `text-strong` fill, `canvas` text, radius full, h 40 (lg 44), px 20, 14–15px/500; optional trailing arrow icon | One per view: "Get started"                                                             |
| **Primary-dark** (alt.) | `surface-3` fill, `border`, `highlight`, `text-strong` text, radius 12                                         | Use instead of Primary when the brand is ultra-dark; pick one primary style per product |
| **Secondary**           | `surface-3` fill (or transparent + `border`), `text`                                                           | "Talk to sales", "Log in"                                                               |
| **Ghost / link**        | No fill, `text-muted` → `text` on hover, optional leading icon                                                 | "Setup prompt", "GitHub"                                                                |
| **Link-accent**         | `accent` text + `›` chevron that moves 2px right on hover                                                      | "Learn more ›" inside cards                                                             |
| **Icon**                | 32–36 square, radius 8–10, `text-muted`, hover `surface-4`                                                     | Copy, theme toggle, socials                                                             |

States: hover = lighten fill ~6% (primary: `#fff` → `#e5e5e5`), active = scale 0.98, focus-visible = 2px `ring` + 2px offset (offset colour = canvas), disabled = 40% opacity + no pointer, loading = spinner replaces icon, width locked.

## Navigation bar

- Height 64. Sticky. At top: transparent. After 8px scroll: `canvas` at 70% + `backdrop-blur(12px)` + bottom `border-subtle`.
- Left: wordmark (20–24px tall). Centre (or left-aligned after logo): links 14px/500 `text-muted` → `text` on hover, dropdown chevron 12px. Right: "Log in" (ghost/secondary) + primary CTA (sm).
- Optional: GitHub star count (`icon + 50K` in `text-muted`), placed before auth buttons.
- **Floating pill variant**: nav inside a rounded-full (or radius 24) container with `border` and translucent fill, inset 16–24px from the top.
- Dropdowns: mega-menu panel `surface-3`, radius 16, padding 8; items have icon (20) + title (14/500) + description (13 `text-muted`); hover `surface-4`.
- Mobile (< lg): logo + menu button; opens full-height sheet with large (18px) links and CTAs pinned at bottom.

## Badges & pills

- **Status badge**: h 22, px 8, radius 6, 12px/500, status text colour on 12% tinted background. Optional 6px dot before the label.
- **Announcement pill** (above hero headline or beside it): radius full, `border`, `surface-2`, padding 4/4/4/4, contains a small inner chip ("New", accent dot) + text 13px `text-muted` + `→`. Whole pill is a link.
- **Eyebrow**: mono 12px UPPERCASE tracking 0.08em `text-subtle`, optional leading icon or 6px accent square.

## Cards

- **Feature card (bento tile)**: `surface-2` (or transparent with `border-subtle`), radius 20, overflow hidden. Top 55–65%: product mockup area, often bleeding off the edges with a bottom fade mask to the card colour. Bottom: padding 32, icon (20, `text-muted`) → 16 → title (`title`) → 8 → description (`small`, `text-muted`, max 2 lines) → 16 → link-accent.
- **Section panel**: a large rounded container (radius 28, `surface-1`/`surface-3`) that groups an entire section on canvas — gives the page a "stacked sheets" rhythm. Max one level; never put bordered cards inside with the same radius.
- **Stat block**: mono label `text-subtle` + mono value `text` aligned on a baseline, e.g. `Monthly downloads   107,002,724`. Right-aligned table of 2–4 rows, or inline row separated by dots.

## Window chrome (mockups)

- Frame: `surface-2`, `border`, radius 14, overflow hidden.
- Title bar: h 36–40, padding-x 14, three 10px dots in `rgba(255,255,255,0.15)` gap 6; optional centred title (13 `text-subtle`) or right-side language select + copy icon.
- Body: padding 20, mono 13/1.7.
- Variants:
  - **Terminal**: prompt `$` in `text-subtle`, command in `text`, output in `text-muted`, success line with status-green check icon; blinking block caret.
  - **Code window**: line numbers optional in `text-disabled`; syntax: keywords `text`, identifiers `#e5e5e5`, strings accent or `#a5d6a7`-like muted green, comments `text-subtle`. Max 3 syntax colours.
  - **Log stream**: rows `HTTP 200: { "id": "…" }` fading out (opacity steps 1 → 0.2) toward the bottom.
  - **Data table / activity feed**: compact rows (h 40), avatar/icon 24, status badge, relative time right-aligned `text-subtle`.
- Overflowing mockups: mask the bottom/right with `mask-image: linear-gradient(to bottom, #000 70%, transparent)`.

## Code block (docs)

`surface-2`, `border`, radius 12, padding 16/20, mono 13–14. Top-right actions: copy (icon button) and optional "ask AI"/"open in" icon. Header tab variant: "Terminal" label with icon left, "Copy" right, separated by `border-subtle`. Inline code: `surface-3`, radius 4, padding 2/6, 0.9em.

## Inputs & search

- Input: h 40, `surface-2`, `border`, radius 10, padding-x 12, placeholder `text-subtle`; focus = `border-strong` + 2px accent ring.
- Search trigger: looks like an input with leading search icon, placeholder "Search…" and trailing `kbd` hints (`Ctrl` `K`).
- `kbd`: mono 11–12, h 20, px 6, radius 6, `border`, `surface-3`, `text-muted`.
- Copyable field: mono URL/command + copy icon inside a bordered pill (e.g. `https://mcp.example.com/mcp ⧉`).

## Tabs

- **Segmented** (inside mockups/cards): container `surface-3` radius 10 padding 2; active item `canvas`/`surface-1` fill + `text`, inactive `text-muted`.
- **Feature carousel tabs**: 3 columns of title + description; active column full opacity, others 40%; a 1px track under each with an accent/white progress bar filling over ~6s, auto-advancing (pause on hover, respect reduced motion).
- **Underline tabs** (dashboards): 14/500, active = `text` + 2px bottom bar `text-strong`.

## Callout

`surface-2`, `border`, radius 14, padding 16/20, leading info icon (16, `text-muted`), 14–15px text; links underlined with `text-subtle` underline colour. Variants tint the icon only (info/warning/danger).

## Docs sidebar & TOC

- Sidebar 260–280 wide, `canvas`/`surface-1`, right `border-subtle`. Group headings 13–14/600 `text`; items 14 `text-muted`, h 32, radius 8, padding-x 12; active = `surface-4` fill + `text`; nested items show a chevron.
- Right TOC: "On this page" title with icon, items 13–14 `text-subtle`, active = `text` + 1px left bar `text-strong`.
- Bottom-of-sidebar theme switcher: segmented control with system/light/dark icons.

## Logo & integration strip

- Mono eyebrow above: `TRUSTED IN PRODUCTION BY:` (or a short sentence).
- Logos 24–32px tall, `text-subtle` / grayscale, 40–48 gap, centred. On hover: full colour or `text`.
- Integration grid: 6-column grid of 32px monochrome tech icons, generous 32–40 gaps, optional tooltip with name.
- "Works with any agent you use": a row of 5–7 small monochrome agent icons under a demo.

## Footer

- Top: optional compliance/trust row (icon + label, 13 `text-muted`) above a `border-subtle` divider.
- Grid: brand column (logo, newsletter label as eyebrow, 1-line pitch, small subscribe button) + 4–5 link columns. Column heading 14/600 `text`; links 13–14 `text-muted`, 12px row gap.
- Bottom bar: `© year Company` `text-subtle` · status link with green dot "All systems operational" · social icons (16, `text-subtle`) · theme select.

## Big cursor CTA (optional signature)

A 160–200px white circle with "Check it out" (16/500, black) that follows the pointer over a showcase panel. Desktop + fine pointer only; hidden for touch and reduced motion; always also provide a normal visible link.
