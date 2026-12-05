import type { Backdrop, FontKey, ShadowKind, StyleTokens } from "./types";

/** Mix a colour with transparency. Works with any CSS colour. */
export const alpha = (color: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)`;

const mix = (color: string, other: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, ${other})`;

/** Font stacks for the website preview. The variables are set in lib/styles/fonts.ts. */
export const previewFonts: Record<FontKey, string> = {
  sans: "var(--font-geist-sans), system-ui, sans-serif",
  grotesk: "var(--font-schibsted), var(--font-geist-sans), sans-serif",
  serif: "var(--font-preview-serif), Georgia, serif",
  mono: "var(--font-geist-mono), ui-monospace, monospace",
  pixel: "var(--font-preview-pixel), ui-monospace, monospace",
  terminal: "var(--font-preview-terminal), ui-monospace, monospace",
  hand: "var(--font-preview-hand), cursive",
  condensed: "var(--font-preview-condensed), Impact, sans-serif",
  rounded: "var(--font-preview-rounded), ui-rounded, sans-serif",
  deco: "var(--font-preview-deco), Georgia, serif",
  system: "'Times New Roman', Times, serif",
};

/** What the skill recommends to a project, as CSS stacks and names. */
export const fontAdvice: Record<FontKey, { names: string; stack: string }> = {
  sans: { names: "Inter or Geist", stack: '"Inter", "Geist", system-ui, sans-serif' },
  grotesk: { names: "Schibsted Grotesk, Neue Haas Grotesk or Satoshi", stack: '"Schibsted Grotesk", "Inter", sans-serif' },
  serif: { names: "Instrument Serif, Fraunces or Cormorant", stack: '"Instrument Serif", "Fraunces", Georgia, serif' },
  mono: { names: "Geist Mono, JetBrains Mono or IBM Plex Mono", stack: '"Geist Mono", "JetBrains Mono", ui-monospace, monospace' },
  pixel: { names: "Press Start 2P or Pixelify Sans", stack: '"Press Start 2P", "Pixelify Sans", monospace' },
  terminal: { names: "VT323 or IBM Plex Mono", stack: '"VT323", "IBM Plex Mono", ui-monospace, monospace' },
  hand: { names: "Caveat or Patrick Hand", stack: '"Caveat", "Patrick Hand", cursive' },
  condensed: { names: "Anton, Bebas Neue or Oswald", stack: '"Anton", "Bebas Neue", Impact, sans-serif' },
  rounded: { names: "Fredoka, Nunito or Quicksand", stack: '"Fredoka", "Nunito", ui-rounded, sans-serif' },
  deco: { names: "Poiret One or Limelight", stack: '"Poiret One", "Limelight", Georgia, serif' },
  system: { names: "the browser defaults (Times New Roman, Arial)", stack: '"Times New Roman", Times, serif' },
};

/** `unit` turns a length in px on an 800px screen into a CSS length. */
export function shadowValue(t: StyleTokens, unit: (px: number) => string): string {
  const u = unit;
  const dark = t.mode === "dark";
  switch (t.shadow) {
    case "none":
      return "none";
    case "soft":
      return `0 ${u(8)} ${u(24)} ${dark ? "rgba(0,0,0,0.45)" : "rgba(17,24,39,0.08)"}`;
    case "hard":
      return `${u(5)} ${u(5)} 0 ${t.mode === "dark" ? "#000" : t.fg}`;
    case "neu":
      return `${u(7)} ${u(7)} ${u(14)} ${mix(t.bg, "#000", 82)}, ${u(-7)} ${u(-7)} ${u(14)} ${mix(t.bg, "#fff", 30)}`;
    case "clay":
      return `${u(8)} ${u(10)} ${u(22)} ${alpha(t.accent, 22)}, inset ${u(-4)} ${u(-5)} ${u(10)} rgba(0,0,0,0.06), inset ${u(4)} ${u(5)} ${u(10)} rgba(255,255,255,0.85)`;
    case "glow":
      return `0 0 ${u(36)} ${alpha(t.accent, 28)}`;
    case "elevation":
      return `0 1px 2px rgba(0,0,0,0.08), 0 ${u(4)} ${u(12)} rgba(0,0,0,0.08)`;
    case "bevel":
      return `inset ${u(2)} ${u(2)} 0 rgba(255,255,255,0.8), inset ${u(-2)} ${u(-2)} 0 rgba(0,0,0,0.4)`;
  }
}

/** Background layers for the canvas. Shapes are drawn as elements by the preview instead. */
export function backdropValue(t: StyleTokens, unit: (px: number) => string): string | undefined {
  const u = unit;
  const a2 = t.accent2 ?? t.accent;
  const layers: Record<Backdrop, string | undefined> = {
    none: undefined,
    shapes: undefined,
    spots: `radial-gradient(60% 55% at 85% 0%, ${alpha(t.accent, 24)}, transparent 70%), radial-gradient(45% 50% at 0% 100%, ${alpha(a2, 18)}, transparent 70%)`,
    aurora: `radial-gradient(70% 60% at 20% 10%, ${alpha(t.accent, 38)}, transparent 70%), radial-gradient(60% 60% at 90% 30%, ${alpha(a2, 34)}, transparent 70%), radial-gradient(50% 50% at 50% 100%, ${alpha(t.accent, 20)}, transparent 70%)`,
    blobs: `radial-gradient(35% 45% at 15% 20%, ${alpha(t.accent, 55)}, transparent 70%), radial-gradient(40% 45% at 85% 25%, ${alpha(a2, 60)}, transparent 70%), radial-gradient(45% 40% at 60% 95%, ${alpha(t.accent, 40)}, transparent 70%)`,
    grid: `linear-gradient(${t.border} 1px, transparent 1px) 0 0 / ${u(40)} ${u(40)}, linear-gradient(90deg, ${t.border} 1px, transparent 1px) 0 0 / ${u(40)} ${u(40)}`,
    dots: `radial-gradient(${alpha(t.fg, 14)} 1px, transparent 1.5px) 0 0 / ${u(20)} ${u(20)}`,
    halftone: `radial-gradient(${alpha(t.accent, 45)} 28%, transparent 32%) 0 0 / ${u(14)} ${u(14)}`,
    scanlines: `repeating-linear-gradient(0deg, ${alpha(t.accent, 7)} 0 1px, transparent 1px ${u(4)})`,
    sunset: `linear-gradient(180deg, transparent 35%, ${alpha(t.accent, 35)} 70%, ${alpha(a2, 45)} 100%)`,
    paper: `repeating-linear-gradient(0deg, ${alpha(t.fg, 3)} 0 1px, transparent 1px ${u(6)}), radial-gradient(120% 80% at 50% 0%, ${alpha("#fff", 30)}, transparent)`,
    stripes: `repeating-linear-gradient(45deg, ${alpha(a2, 55)} 0 ${u(12)}, transparent ${u(12)} ${u(24)})`,
    tiles: `conic-gradient(${alpha("#fff", 10)} 25%, transparent 0 50%, ${alpha("#fff", 10)} 0 75%, transparent 0) 0 0 / ${u(32)} ${u(32)}`,
    sheen: `linear-gradient(120deg, ${alpha("#ff9ad5", 35)}, ${alpha("#9be7ff", 35)} 35%, ${alpha("#c3ffb0", 30)} 60%, ${alpha("#ffe29a", 35)})`,
  };
  return layers[t.backdrop];
}

export const shadowNotes: Record<ShadowKind, string> = {
  none: "No shadows. Separate layers with colour steps and borders.",
  soft: "One soft, low shadow for raised elements such as cards and menus.",
  hard: "Hard offset shadows with no blur, all in the same direction and distance.",
  neu: "Paired light and dark shadows that extrude controls from the background.",
  clay: "A soft coloured outer shadow plus inner highlights, so shapes look puffy.",
  glow: "One soft glow in the accent colour behind the main element only.",
  elevation: "A small set of elevation levels; higher layers cast larger shadows.",
  bevel: "Bevels: light top-left edge and dark bottom-right edge for raised controls.",
};

export const backdropNotes: Record<Backdrop, string> = {
  none: "A plain canvas.",
  spots: "One or two blurred spots of the accent colour behind the hero.",
  aurora: "Slow, blurred bands of two neighbouring colours behind content panels.",
  blobs: "Large blurred colour blobs behind translucent panels.",
  grid: "A faint line grid on the canvas.",
  dots: "A faint dot grid on the canvas.",
  halftone: "Halftone dots in the accent colour, behind decorative areas only.",
  scanlines: "Faint horizontal scanlines, never over small text.",
  sunset: "A sunset gradient towards the bottom of the hero.",
  paper: "A faint paper texture.",
  stripes: "Bold diagonal stripes in the second colour.",
  tiles: "A low-contrast tiled pattern.",
  sheen: "An iridescent sheen on one hero object or area.",
  shapes: "Geometric confetti shapes clustered at the edges.",
};
