# Layouts

## App shell

```
┌ sidebar 16rem ┬ h-12 bar: [toggle] | Crumb / Page            [actions] ┐
│ New ... (primary)                                                       │
│ Search  Ctrl K│ page body (full width, scrolls)                         │
│ nav groups    │                                                         │
│ upgrade card  │                                                         │
│ user menu     │                                                         │
└───────────────┴─────────────────────────────────────────────────────────┘
```

- Sidebar `bg-sidebar`; the main area is a `bg-background` panel with `rounded-xl ring-1 ring-foreground/10` inset by `m-2` (desktop).
- Top bar (`PageShell`): `h-12 border-b px-3`, sidebar toggle, vertical separator, breadcrumbs (`text-[13px]`, last crumb `font-semibold`), actions right-aligned with `gap-1.5`.
- Page body: `px-4 py-6 sm:px-6 lg:py-7`, full width. Page heading (`PageTitle`) with description below and actions on the right, `mb-6`.
- Mobile: sidebar becomes a sheet; breadcrumbs keep only the last item.

## List page (invoices, clients)

Full-bleed, no page padding, regions stacked with hairlines:
1. Count tabs (`All 7  Drafts 5  Sent 0 ...`) left, toolbar right: search (`w-56`), filter select, `outline` buttons, one primary "New ...".
2. `StatStrip` with four tiles.
3. Table filling the rest; it scrolls on its own.

## Detail page (client, invoice)

Two columns: left profile panel `w-[330px] border-r` (avatar, name, meta, status pills, a row of `outline` action buttons, then `DETAILS`, `HOW THEY PAY`, `HISTORY` sections as label/value rows with `size-4` icons), right side with tabs (each tab shows a count) over stat tiles and panels.

## Dashboard

Stat strip, then panels in a `grid gap-4 lg:grid-cols-3` (chart spans 2). First run: replace the grid with an empty state and an onboarding checklist. Never show zeros dressed up as charts.

## Settings

A dialog or page with grouped left nav and a single right column of sections; each section is title, description, control. Save is immediate (toast) for toggles, explicit for forms.

## Landing page

1. Navbar: logo, 4 text links (`text-[13px] text-muted-foreground`), right side theme toggle, "Log in" ghost, primary CTA. Sticky, `bg-background/70 backdrop-blur` after scroll.
2. Hero, centred: "New" pill, two-line headline (second line muted), one paragraph, primary + ghost CTA (`h-8 px-3 text-[13px]`), three check items below (`text-[13px]` with emerald check circles). Backdrop: `RayField` + a soft top light + dashed guide lines at the content edges.
3. Product showcase: the real app inside a browser window (`rounded-2xl border bg-card` with a 3-dot bar and an address pill), `max-w-[1288px]`, the float shadow.
4. Feature sections: heading + muted lead on the left, real UI on the right, or a bento of real UI crops. No icon-card triplets.
5. Footer: logo + one-line pitch + "Star on GitHub" outline button on the left, link columns (`text-[13px] muted`, external links with `↗`), small "New" pills on fresh items, bottom bar with copyright, status dot, social icons and theme switch.

## Pricing

Three cards `grid gap-4 md:grid-cols-3`, `rounded-2xl border bg-card p-6`. Name `19px`, tagline, price `40px` with `/ month` muted, small note, hairline, "Included" list with `CircleCheck` icons (brand for included, muted + `Soon` pill for planned). The featured plan gets one soft brand glow and dotted texture in its top-right corner and a tilted `foreground` badge ("Best value"). Lead paragraph above explains what is free in plain words.

## Auth

Split screen inside a `rounded-2xl` frame: form left (`max-w-sm`, segmented Log in / Sign up switch, centred title, Google button with its real logo, `OR` divider, fields, full-width primary button, small links), right a brand-coloured panel showing a real document from the product with one caption card. Single column on mobile.
