# Devtool Noir — Page Layouts

Build pages from these sections. A landing page uses 6–9 of them; never all. Alternate dense sections (bento, demo) with quiet ones (statement, logos) to create rhythm.

## Landing page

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

## Docs layout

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

## Pricing

- 3 tiers in a row, `surface-2` cards radius 20; recommended tier gets `border-strong` + small accent badge, not a different background colour.
- Price: 40–48px grotesk; period `text-subtle`. Feature list with 16px check icons in `text-muted`.
- Comparison table below: sticky header, mono for limits/quotas, `border-subtle` row dividers.

## Dashboard / app

- Sidebar 240: org switcher at top (select with avatar), grouped nav with mono eyebrow group labels (PROJECT, DEVELOP, DEPLOY), icon 16 + label 14, active = `surface-4`.
- Content: breadcrumb (`Workflows > Release iOS`), page title 20–24/600 + mono subtitle (file name), action buttons right ("Re-run" secondary).
- Summary row: 3–5 label/value pairs (label 12 `text-subtle`, value 14 `text` with status icon).
- Tabs (underline/segmented) → content cards. Tables: h 44 rows, `border-subtle` dividers, status badges, mono IDs, relative times.
- Empty states: icon in a 40px `surface-3` square, title, one sentence, primary action. Loading: skeletons in `surface-3` with shimmer.
