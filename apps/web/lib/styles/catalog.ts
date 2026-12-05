import { categories } from "./data/helpers";
import { set1 } from "./data/set-1";
import { set2 } from "./data/set-2";
import { set3 } from "./data/set-3";
import { set4 } from "./data/set-4";
import type { ExampleKind, StyleCategory, StyleSkill } from "./types";

export { categories };

export const styles: StyleSkill[] = [...set1, ...set2, ...set3, ...set4].map((entry, index) => ({
  ...entry,
  position: index + 1,
}));

const bySlug = new Map(styles.map((entry) => [entry.slug, entry]));
const categoryBySlug = new Map(categories.map((entry) => [entry.slug, entry]));

export function getStyle(slug: string): StyleSkill | undefined {
  return bySlug.get(slug);
}

export function getCategory(slug: string): StyleCategory {
  const category = categoryBySlug.get(slug);
  if (!category) throw new Error(`Unknown style category: ${slug}`);
  return category;
}

/** Same category first, then neighbours in the list. */
export function relatedStyles(style: StyleSkill, count = 4): StyleSkill[] {
  const sameCategory = styles.filter(
    (entry) => entry.category === style.category && entry.slug !== style.slug,
  );
  return sameCategory.slice(0, count);
}

/** The previous and next skill in catalog order, wrapping at the ends. */
export function neighbours(style: StyleSkill) {
  const index = styles.indexOf(style);
  return {
    previous: styles[(index - 1 + styles.length) % styles.length],
    next: styles[(index + 1) % styles.length],
  };
}

export interface ShowcaseEntry {
  id: string;
  style: StyleSkill;
  kind: ExampleKind;
}

/**
 * Every example screen. Neighbouring cards come from different styles, and each
 * style starts at a different screen so the first rows are not all landing pages.
 */
export const showcase: ShowcaseEntry[] = [0, 1, 2].flatMap((round) =>
  styles.flatMap((style, index) => {
    const kind = style.examples[(round + index) % style.examples.length];
    return kind ? [{ id: `${style.slug}-${kind}`, style, kind }] : [];
  }),
);
