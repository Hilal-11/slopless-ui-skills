import type { Ecosystem, ExampleKind, StyleCategory, StyleSkill, StyleTokens } from "../types";

const lightBase: StyleTokens = {
  mode: "light",
  bg: "#fafaf9",
  surface: "#ffffff",
  fg: "#171717",
  muted: "#5f5f5f",
  border: "rgba(0,0,0,0.1)",
  accent: "#2563eb",
  accentFg: "#ffffff",
  display: "grotesk",
  body: "sans",
  weight: 600,
  tracking: -0.03,
  radius: 10,
  borderWidth: 1,
  shadow: "none",
  backdrop: "none",
  density: "normal",
  align: "left",
};

const darkBase: StyleTokens = {
  ...lightBase,
  mode: "dark",
  bg: "#0a0a0a",
  surface: "#151515",
  fg: "#f5f5f5",
  muted: "#a1a1a1",
  border: "rgba(255,255,255,0.1)",
  accent: "#f5f5f5",
  accentFg: "#0a0a0a",
};

export const light = (tokens: Partial<StyleTokens>): StyleTokens => ({ ...lightBase, ...tokens });
export const dark = (tokens: Partial<StyleTokens>): StyleTokens => ({ ...darkBase, ...tokens });

export const categories: StyleCategory[] = [
  { slug: "minimal", name: "Minimal & clean", summary: "Few elements, clear type and space that does the work.", position: 1 },
  { slug: "dark-premium", name: "Dark & premium", summary: "Deep backgrounds, restrained light and a sense of cost.", position: 2 },
  { slug: "depth", name: "Depth & material", summary: "Glass, soft plastic, clay and paper layers.", position: 3 },
  { slug: "expressive", name: "Bold & expressive", summary: "Loud type, hard edges and colour with attitude.", position: 4 },
  { slug: "soft", name: "Soft & friendly", summary: "Round shapes, warm colours and kind words.", position: 5 },
  { slug: "retro", name: "Retro & era", summary: "Interfaces that borrow from a decade.", position: 6 },
  { slug: "futuristic", name: "Futuristic & tech", summary: "Neon, light and data overlays.", position: 7 },
  { slug: "organic", name: "Natural & organic", summary: "Earth colours, curves and a slower pace.", position: 8 },
  { slug: "editorial", name: "Editorial & content", summary: "Built for reading, images and stories.", position: 9 },
  { slug: "layout", name: "Layout", summary: "Styles defined by how the page is arranged.", position: 10 },
  { slug: "business", name: "Business & product", summary: "What buyers of software and goods expect.", position: 11 },
  { slug: "theme", name: "Theme & mode", summary: "Light, dark and contrast, done properly.", position: 12 },
  { slug: "interaction", name: "Interaction-led", summary: "Styles defined by how the interface responds.", position: 13 },
];

interface Details {
  description: string;
  bestFor: string[];
  avoid: string[];
  dos: string[];
  donts: string[];
  tokens: StyleTokens;
  examples: ExampleKind[];
  status?: StyleSkill["status"];
  docsPath?: string;
  source?: string;
  platforms?: Ecosystem[];
}

/** Positions are filled in by the index, in the order the styles are listed. */
export function style(
  category: string,
  slug: string,
  name: string,
  styleLabel: string,
  traits: string,
  details: Details,
): Omit<StyleSkill, "position"> {
  return {
    slug,
    name,
    style: styleLabel,
    category,
    summary: traits.charAt(0).toUpperCase() + traits.slice(1) + ".",
    traits: traits.split(/[,;]\s*/).map((trait) => trait.charAt(0).toUpperCase() + trait.slice(1)),
    status: details.status ?? "planned",
    platforms: details.platforms ?? ["web"],
    docsPath: details.docsPath ?? null,
    source: details.source ?? null,
    ...details,
  };
}
