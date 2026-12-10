# Components

Start from the shadcn component, then apply these classes. Code for the custom pieces is in `examples/patterns.tsx`.

## Button (`examples/button.tsx`)

| Variant | Look | Use |
| --- | --- | --- |
| `default` | brand gradient, white text, solid bottom shadow | the one main action |
| `outline` | `border bg-background`, `hover:bg-muted` | toolbar actions (Filter, Export, Edit view) |
| `secondary` | `bg-secondary` | secondary action beside a primary |
| `ghost` | text only, `hover:bg-muted` | nav, icon buttons, "Browse templates" |
| `destructive` | `bg-destructive/10 text-destructive` | delete, void |
| `link` | underline on hover | inline actions |

Sizes: `xs` h-6, `sm` h-7, `default` h-8, `lg` h-9, `icon` size-8. Icon first: `<Plus /> New invoice`. Arrow last, nudging on hover (`ArrowNudge`). Links styled as buttons use `buttonVariants()` on the `<a>`.

## Fields

- Input/select: `h-8 rounded-lg border-input px-2.5 text-sm`, dark `bg-input/30`, focus `ring-3 ring-ring/50`.
- Search: input with a leading `Search` icon and a trailing `kbd` hint (`Ctrl K`).
- Labels above fields, `text-[13px] font-medium`, `gap-1.5`. Helper and error text `text-xs` below.
- Required marks: brand-coloured `*` after the label.
- Money inputs: currency symbol as a leading addon, value right-aligned, `tabular-nums`.

## Pills and tags

- **Status pill**: `inline-flex items-center gap-1.5 rounded-full border bg-background px-2 py-0.5 text-[11px] font-medium text-foreground/85` + dot. See `StatusPill`.
- **Count tab**: segmented filters read `All 7 · Drafts 5 · Overdue 1`. Count is `text-muted-foreground`, red only for overdue counts. Active tab `bg-muted rounded-md`.
- **Soon**: `rounded-md border px-1.5 text-[11px] text-muted-foreground`; the row it belongs to is `text-muted-foreground/70` and not clickable.
- **New**: `rounded-full bg-brand/10 px-1.5 text-[10px] font-semibold uppercase tracking-wide text-brand`.
- **Pro**: amber crown icon + `text-amber-700 dark:text-amber-300` text, never an amber block.
- **Kbd**: `rounded border bg-muted px-1 text-[11px]`.
- **Count badge in nav**: `min-w-5 rounded-md bg-red-500/10 text-red-600 text-[11px]` for overdue items only.

## Cards

- Base: `rounded-xl bg-card ring-1 ring-foreground/10`, padding `p-4`, title `text-sm font-semibold`, description `text-[13px] text-muted-foreground`.
- Panel with a header: header row `px-4 h-11 border-b`, icon `size-4 text-muted-foreground` + `text-sm font-semibold` title, action on the right.
- Cards inside a page section are separated by `gap-4`. Content inside a card is separated by `divide-y`, not by more cards.

## Stat strip (`StatStrip`, `StatTile`)

Edge-to-edge row of 2 (mobile) or 4 (desktop) tiles split by hairlines. Each tile: label `text-xs muted`, value `text-xl semibold tabular-nums`, note `text-xs muted` ("1 invoice waiting for payment"). Optional tiny sparkline on the right (1px stroke, `muted-foreground`, end dot in the status colour). Overdue value in red, collected in emerald.

## Table

- shadcn `table` / TanStack Table. Full-bleed: no outer card, header row `h-9 text-xs text-muted-foreground`, each header has a `size-3.5` icon.
- Rows `h-10 text-[13px]`, `hover:bg-muted/30`, vertical hairlines between columns allowed in data-dense tables.
- First column: checkbox, then row number in `text-muted-foreground`. Money right-aligned and tabular. Placeholder values are an em dash `—` in muted text.
- Row actions in a trailing `...` ghost icon button. Footer row may hold "Calculate" / "Sum ₹53,317" aggregates.

## Empty state

Centered inside the region it replaces: icon tile (`size-10 rounded-lg border bg-background` with a `size-5 text-brand` icon), title `text-sm font-semibold`, one or two lines of `text-[13px] text-muted-foreground`, one primary button. Large empty regions may use a subtle top wash: `bg-linear-to-b from-muted/60 to-transparent`.

## Onboarding checklist

Card with title and one-line description, then `divide-y` rows: step marker (done = emerald circle-check, todo = numbered circle), title `text-[13px] font-medium` (done = `line-through text-muted-foreground`), description `text-xs`. The next step gets the primary button on the right.

## Option tiles (theme, font, plan)

Grid of `rounded-xl border bg-card p-3` tiles. Selected: `ring-2 ring-brand border-transparent` and a filled brand check (`size-5 rounded-full bg-brand text-white`) in the top-right corner. Show a real preview inside (mini app for themes, "Aa" for fonts).

## Dialog: settings

`max-w-3xl rounded-2xl` with a left nav (`w-52 border-r`, grouped with `text-[11px] uppercase tracking-wide` labels) and a scrolling right panel. Each section: `text-[15px] font-semibold` title, `text-[13px]` muted description, then the control.

## Charts

shadcn `chart` with Recharts. Two series max per chart: brand blue for the main series, `muted-foreground` or amber for the comparison. 1px gridlines `stroke-border`, no fills except a 10% area under the main line. Legend as small dots inline above the chart. Range switcher (`3M 6M 12M`) as a segmented control.

## Sidebar nav

shadcn `sidebar`, `16rem`. Items `h-8 rounded-lg px-2 text-[13px]` with `size-4` lucide icons. Active: `bg-background ring-1 ring-foreground/10 shadow-xs font-medium`. Group labels `text-[11px] uppercase tracking-wide text-muted-foreground`. Primary "New ..." button full width at the top, search below it, user menu pinned at the bottom.
