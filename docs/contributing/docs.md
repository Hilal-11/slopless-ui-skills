# Docs

Pages are MDX files in `apps/web/content/docs`, rendered with [Fumadocs](https://fumadocs.dev).

## Structure

| Folder | Section in the sidebar |
| --- | --- |
| `content/docs/*.mdx` | Get started and Help pages |
| `content/docs/skills/(category)/` | One folder per category, one page per skill |
| `content/docs/frameworks/` | One page per web framework |
| `content/drafts/mobile/` | Mobile guides, kept out of the site until mobile skills ship |

The order of the sidebar is set in `content/docs/meta.json`, and in each folder's `meta.json`.

## Add a page

```md
---
title: "My page"
icon: Map
description: "One sentence about this page."
---

## First heading

Text.
```

Then add the file name to `pages` in that folder's `meta.json`.

| Field | Meaning |
| --- | --- |
| `title` | Page title and sidebar name |
| `icon` | A [Lucide](https://lucide.dev/icons) icon name (top-level pages only) |
| `description` | Text under the title and in search |
| `status: planned` | Shows **Soon** in the sidebar and a note at the top |

## Writing style

- Start with what the reader wants to do.
- Use short sentences and common words.
- Show the command or the code.
- Never describe planned work as finished.
- Give no numbers you cannot prove.
