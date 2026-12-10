# Motion

Library: `motion` (`import { motion, MotionConfig } from "motion/react"`). CSS transitions for hover and press. GSAP only for scroll-linked timelines, never both on one element.

## Timing

| Kind | Duration | Easing |
| --- | --- | --- |
| Hover, press, colour | 120-200ms | `ease-out` |
| Menus, popovers, tabs indicator | 150-250ms | `[0.2, 0, 0, 1]` |
| Dialogs, sheets | 250-300ms | `[0.2, 0, 0, 1]` |
| Hero entrance | 700ms, stagger 80ms | `[0.2, 0, 0, 1]` |
| Layout changes (lists, tabs) | spring `{ type: "spring", stiffness: 500, damping: 40 }` | - |
| Ambient (hero rays) | 160s per turn | linear |

Animate only `opacity`, `transform`, `filter`. Never width, height, top or box-shadow in loops.

## Entrance

```tsx
const ease = [0.2, 0, 0, 1] as const
const rise = {
  hidden: { opacity: 0, y: 12, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease } },
}

<MotionConfig reducedMotion="user">
  <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
    <motion.div variants={rise}>{pill}</motion.div>
    <motion.h1 variants={rise}>{title}</motion.h1>
    <motion.p variants={rise}>{lead}</motion.p>
  </motion.div>
</MotionConfig>
```

Hero headlines may stagger word by word (each word an `inline-block` `motion.span`). Below the fold use `whileInView` with `viewport={{ once: true, margin: "-80px" }}`. In the app, only dialogs, toasts and newly added rows animate in.

## Micro-interactions

- Primary button: press `translate-y-px` and shadow to `0 1px 0`; links styled as buttons `active:scale-[0.97]`.
- Arrow after a label nudges `translate-x-0.5` on hover (200ms).
- "New" pill arrow: two arrows in a 20px circle; on hover the strip slides so the second arrow enters (300ms).
- Rows and stat tiles tint `bg-muted/30` on hover; no lift, no shadow.
- Tabs and segmented controls: active background slides with `layoutId`.
- Theme switch cross-fades with `document.startViewTransition` (280ms).
- Copy buttons swap icon to a check for 1.5s.

## Reduced motion

`MotionConfig reducedMotion="user"` around every animated tree; CSS keyframes behind `motion-safe:`. With reduced motion, content appears in place with no transform and the hero rays stop.
