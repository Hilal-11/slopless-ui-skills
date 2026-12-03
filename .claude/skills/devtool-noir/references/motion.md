# Devtool Noir — Motion & Hero Art

Motion here is **slow, precise and sparse**. One ambient effect per page, micro-interactions everywhere else. Everything must degrade to a static, fully readable page under `prefers-reduced-motion: reduce`.

## Micro-interactions

| Element              | Effect                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------- |
| Buttons              | fill/border transition 120ms; press scale 0.98; trailing arrow translates 2px on hover            |
| Links "Learn more ›" | chevron translates 2px; colour shift                                                              |
| Cards                | border `border-subtle` → `border` and mockup inside shifts up 4px over 200ms. No card lift/shadow |
| Copy buttons         | icon swaps to check for 1.5s, `aria-live` "Copied"                                                |
| Nav                  | background/blur fades in after scroll over 200ms                                                  |
| Menus/dialogs        | opacity + 4px translate/scale 0.98 → 1, 160–200ms ease-out                                        |

## Section reveal

Elements fade in with 8–12px upward translate, 500ms ease-out, staggered 60–80ms, triggered once at ~20% visibility (IntersectionObserver or CSS `animation-timeline: view()`). Never animate body text letter by letter except in the statement section.

## Signature effects (choose at most ONE per page)

1. **Scroll text reveal (statement)** — split sentence into words/chars; each goes from `text-disabled` to `text-strong` as scroll progress passes it. Use CSS scroll-driven animations where supported, JS fallback. Reduced motion: render fully in `text-strong`.
2. **Starfield** — canvas of 1px dots at 8–20% opacity, very slow drift or twinkle (opacity 0.1 ↔ 0.4 over 3–6s). ≤ 150 dots; pause when off-screen.
3. **Radial burst** — thin lines and dots radiating from a centred brand mark, slowly rotating (60s per turn) or pulsing. SVG, not video.
4. **Light beam** — a single diagonal soft gradient streak (`linear-gradient` at ~-20deg, white 4–6% opacity, blurred 60px) slowly sweeping across the hero over 8–12s.
5. **3D object** — one monochrome, matte/metal object (render or Spline/Three.js) gently rotating; must be lazy-loaded with a static poster image.
6. **Cursor-follow CTA** — see components. Fine pointer only.
7. **Typing terminal** — command types at ~35ms/char, output appears line by line; loops with a pause ≥ 4s, or runs once.
8. **Live feed** — rows in a log/table mockup appear every 2–3s with status badge transition (Queued → Delivered).

## Performance & accessibility

- Animate only `opacity` and `transform` (and `background-position` for beams).
- `@media (prefers-reduced-motion: reduce)` → disable ambient effects, auto-advancing carousels and typing; show final state.
- Auto-advancing tabs/carousels must have pause on hover/focus and visible controls.
- Ambient canvases: `aria-hidden="true"`, `pointer-events: none`, stop on `visibilitychange`.
