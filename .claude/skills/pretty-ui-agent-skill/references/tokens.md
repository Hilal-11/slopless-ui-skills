# Tokens

Full theme: `examples/globals.css`. It is shadcn's `neutral` base plus three brand variables and a font switch.

## Colour

| Role | Token (Tailwind) | Light | Dark |
| --- | --- | --- | --- |
| Page | `bg-background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` |
| Text | `text-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| Raised surface | `bg-card`, `bg-popover` | white | `oklch(0.205 0 0)` |
| Sidebar | `bg-sidebar` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` |
| Quiet fill, hover | `bg-muted` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| Secondary text | `text-muted-foreground` | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` |
| Lines | `border-border` | `oklch(0.922 0 0)` | `white / 10%` |
| Field border | `border-input` | `oklch(0.922 0 0)` | `white / 15%` |
| Focus | `ring-ring/50` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` |
| Brand | `bg-brand`, `text-brand` | `#0061FF` | `#0061FF` (text: `#6DA2FF`) |
| Brand bottom | `to-brand-deep` | `#0D41E1` | `#0D41E1` |
| Button shadow | `var(--brand-shadow)` | `#0A2C9C` | `#061A66` |
| Danger | `text-destructive` | `oklch(0.577 0.245 27.3)` | `oklch(0.704 0.191 22.2)` |

### Status

Status appears as a 6px dot (`size-1.5 rounded-full`) in a neutral pill, or as coloured text on a number. Nothing else is tinted.

| State | Dot | Text on numbers |
| --- | --- | --- |
| Draft, inactive | `bg-muted-foreground/60` | - |
| Sent, info | `bg-sky-500` | - |
| Viewed, credited | `bg-violet-500` | - |
| Part paid | `bg-teal-500` | - |
| Paid, done, success | `bg-emerald-500` | `text-emerald-700 dark:text-emerald-400` |
| Due soon, warning, Pro | `bg-amber-500` | `text-amber-700 dark:text-amber-300` |
| Overdue, error | `bg-red-500` | `text-red-600 dark:text-red-400` |
| Void, cancelled | `bg-zinc-400` | - |

Brand tint for small labels only: `bg-brand/10 text-brand dark:bg-brand/20 dark:text-[#6da2ff]` (the "New" tag).

## Typography

One interface family through `--font-ui` (default Geist; Inter, IBM Plex Sans or Manrope also fit). Mono is Geist Mono. The body is `font-medium`.

| Use | Class |
| --- | --- |
| Badge, pill, kbd | `text-[11px]` (or `text-[10px] uppercase tracking-wide` for tags) |
| Label, note, table header, stat label | `text-xs` |
| **Default app text**: nav, rows, buttons, inputs, descriptions | `text-[13px]` (`text-sm` inside shadcn controls) |
| Card titles, emphasis | `text-sm font-semibold` |
| Section title in a page | `text-[15px] font-semibold` |
| Stat value | `text-lg sm:text-xl font-semibold tracking-[-0.02em] tabular-nums` |
| Page title | `text-xl sm:text-2xl font-semibold tracking-[-0.02em]` |
| Plan name | `text-[19px] font-semibold tracking-[-0.02em]` |
| Price, big number | `text-[40px] leading-none font-semibold tracking-[-0.03em] tabular-nums` |
| Marketing section heading | `text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-balance` |
| Hero | `text-[2.6rem] sm:text-6xl leading-[1.05] font-medium tracking-[-0.04em] text-balance` |
| Marketing body | `text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[60ch]` |

Hero lines may split into a dark first line and a `text-muted-foreground` second line ("Pretty invoices. / Paid faster.").

To change fonts: load the family with `next/font`, then point `--font-ui` at it. Components never name a font.

## Spacing

4px grid. The common steps:

| Where | Value |
| --- | --- |
| Icon to text, inside pills | `gap-1` / `gap-1.5` |
| Between controls in a toolbar | `gap-1.5` / `gap-2` |
| Control padding | `px-2.5` (buttons), `px-2.5 py-1` (inputs) |
| Table cell, stat tile, list row | `px-4 py-3` |
| Card padding | `p-4` (small `p-3`) |
| Page body | `px-4 py-6 sm:px-6 lg:py-7` |
| Page title to content | `mb-6` |
| Marketing sections | `py-20 sm:py-28` |

## Radius

`--radius: 0.625rem` (10px). Scale: `rounded-md` 8, `rounded-lg` 10 (buttons, inputs, menu items), `rounded-xl` 14 (cards, dialogs' inner panels), `rounded-2xl` 18 (dialogs, pricing cards, showcase window), `rounded-full` (pills, avatars, nav pill). Nested radius = outer minus padding.

## Shadow

Exactly four. Anything else is slop.

| Name | Value | Used on |
| --- | --- | --- |
| Solid button | `inset 0 1px 0 rgb(255 255 255/.16), 0 2px 0 var(--brand-shadow), 0 6px 14px -6px rgb(13 65 225/.5)` | primary button |
| Pressed | `inset 0 1px 0 rgb(255 255 255/.1), 0 1px 0 var(--brand-shadow)` | primary button `:active` |
| Hairline | `shadow-xs` or `ring-1 ring-foreground/10` | pills, outline buttons, cards |
| Float | `0 24px 48px -24px rgb(0 0 0/.35)` (add `0 0 0 1px rgb(0 0 0/.08)` on white) | popovers, dialogs, product showcase |
