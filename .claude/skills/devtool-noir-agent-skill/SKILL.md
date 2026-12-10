---
name: devtool-noir-agent-skill
description: Dark, monochrome developer-tool aesthetic (near-black canvas, hairline borders, one restrained accent, editorial display type, product UI as illustration, window/terminal mockups, monospace for technical text). Use when designing or building landing pages, docs, pricing, dashboards or apps for developer tools, APIs, SDKs, CLIs, infrastructure, AI/agent products or technical SaaS, or when the user asks for a dark, premium, minimal, "devtool" look.
---

# Devtool Noir

A design language for technical products that should feel **precise, quiet and expensive**. The page is almost black and white; depth comes from surface steps and 1px borders, not shadows; colour is reserved for meaning (status, one accent, one hero moment); the product itself — code, terminals, logs, dashboards — is the illustration.

Read the reference that matches the task before writing UI:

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
