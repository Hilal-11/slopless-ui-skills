# Accessibility

Accessibility is part of what "designed" means. SloplessUI cares about it in
two places: the skills we publish, and our own website.

## In the skills

Every skill must produce accessible UI by default. Foundation rules cover:

- Text contrast of at least WCAG 2.2 AA (4.5:1 for body text, 3:1 for large
  text and UI components)
- Visible focus states on every interactive element
- Keyboard access for menus, dialogs, tabs and custom controls
- Touch targets of at least 44 pt on iOS and 48 dp on Android
- Respecting `prefers-reduced-motion`
- Labels for form fields and icon-only buttons

See the [skill checklist](https://github.com/Hilal-11/slopless-ui-skills/blob/main/docs/contributing/skill-checklist.md).
A skill that makes agents produce inaccessible UI is a bug.

## On the website

We aim for **WCAG 2.2 AA** in both light and dark themes, at phone and
desktop widths, and test with keyboard navigation and screen readers
(VoiceOver, NVDA) where we can.

## Report a barrier

If something on the website is hard to use, or a skill leads agents to build
inaccessible UI,
[open an issue](https://github.com/Hilal-11/slopless-ui-skills/issues/new/choose)
and tell us the page or skill, what blocked you, and the browser and assistive
technology you use.
