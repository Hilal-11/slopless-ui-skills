/** The style catalog: shared by the pages, the preview renderer and the registry routes. */

export const fontKeys = [
  "sans",
  "grotesk",
  "serif",
  "mono",
  "pixel",
  "terminal",
  "hand",
  "condensed",
  "rounded",
  "deco",
  "system",
] as const;
export type FontKey = (typeof fontKeys)[number];

export type ShadowKind =
  | "none"
  | "soft"
  | "hard"
  | "neu"
  | "clay"
  | "glow"
  | "elevation"
  | "bevel";

export type Backdrop =
  | "none"
  | "spots"
  | "aurora"
  | "grid"
  | "dots"
  | "halftone"
  | "scanlines"
  | "sunset"
  | "paper"
  | "stripes"
  | "tiles"
  | "sheen"
  | "blobs"
  | "shapes";

/** Everything the preview needs to draw a style. Lengths are px on an 800px-wide screen. */
export interface StyleTokens {
  mode: "light" | "dark";
  bg: string;
  surface: string;
  fg: string;
  muted: string;
  border: string;
  accent: string;
  accentFg: string;
  /** A second colour for styles that use more than one. */
  accent2?: string;
  display: FontKey;
  body: FontKey;
  weight: number;
  /** Letter spacing of headings, in em. */
  tracking: number;
  uppercase?: boolean;
  italic?: boolean;
  radius: number;
  borderWidth: number;
  shadow: ShadowKind;
  backdrop: Backdrop;
  glass?: boolean;
  density: "airy" | "normal" | "dense";
  align: "left" | "center";
}

export const exampleKinds = [
  "landing",
  "dashboard",
  "pricing",
  "mobile",
  "article",
  "store",
  "chat",
] as const;
export type ExampleKind = (typeof exampleKinds)[number];

export const exampleLabels: Record<ExampleKind, string> = {
  landing: "Landing page",
  dashboard: "Dashboard",
  pricing: "Pricing page",
  mobile: "Mobile app",
  article: "Article",
  store: "Online store",
  chat: "Chat app",
};

/** Where a style's skill applies. Mobile ecosystems open after the web catalog. */
export const ecosystems = [
  { id: "web", label: "Web", live: true },
  { id: "ios", label: "iOS", live: false },
  { id: "android", label: "Android", live: false },
] as const;
export type Ecosystem = (typeof ecosystems)[number]["id"];

export interface StyleCategory {
  slug: string;
  name: string;
  summary: string;
  position: number;
}

export type StyleStatus = "available" | "planned";

export interface StyleSkill {
  slug: string;
  name: string;
  /** The style the skill teaches, e.g. "Swiss / International". */
  style: string;
  category: string;
  summary: string;
  description: string;
  traits: string[];
  bestFor: string[];
  avoid: string[];
  dos: string[];
  donts: string[];
  tokens: StyleTokens;
  /** The screens the showcase draws in this style, best first. */
  examples: ExampleKind[];
  status: StyleStatus;
  platforms: Ecosystem[];
  /** Docs page, for skills that have one. */
  docsPath?: string | null;
  /** Repo folder of the skill, once it is written. */
  source?: string | null;
  position: number;
}

export interface Catalog {
  categories: StyleCategory[];
  styles: StyleSkill[];
}
