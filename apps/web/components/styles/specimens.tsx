import type { CSSProperties } from "react";
import { backdropNotes, backdropValue, fontAdvice, previewFonts, shadowNotes, shadowValue } from "@/lib/styles/css";
import type { StyleTokens } from "@/lib/styles/types";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

const px = (value: number) => `${value}px`;

export function Palette({ tokens: t }: { tokens: StyleTokens }) {
  const swatches = [
    ["Canvas", t.bg, "Page background"],
    ["Surface", t.surface, "Cards and panels"],
    ["Text", t.fg, "Headings and body"],
    ["Muted text", t.muted, "Captions, secondary"],
    ["Border", t.border, "Dividers, outlines"],
    ["Accent", t.accent, "Primary action, focus"],
    ["Text on accent", t.accentFg, "Labels on accent"],
    ...(t.accent2 ? [["Second colour", t.accent2, "Supporting fills"]] : []),
  ];
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line-subtle bg-line-subtle sm:grid-cols-4">
      {swatches.map(([name, value, use], index) => (
        <li
          key={name}
          className={cn(
            "group relative bg-canvas p-4",
            // Seven swatches: the last one fills the row instead of leaving a gap.
            swatches.length === 7 && index === 6 && "sm:col-span-2",
          )}
        >
          <span
            aria-hidden
            className="block h-14 rounded-md inset-ring inset-ring-line"
            style={{ background: value }}
          />
          <p className="mt-3 text-sm font-medium text-fg">{name}</p>
          <p className="mt-0.5 truncate font-mono text-xs text-fg-muted" title={value}>
            {value}
          </p>
          <p className="mt-1 text-xs text-fg-subtle">{use}</p>
          <CopyButton value={value} className="absolute top-5 right-5 bg-canvas/80 opacity-0 group-hover:opacity-100 focus-visible:opacity-100" />
        </li>
      ))}
    </ul>
  );
}

export function TypeSpecimen({ tokens: t }: { tokens: StyleTokens }) {
  const display: CSSProperties = {
    fontFamily: previewFonts[t.display],
    fontWeight: t.weight,
    letterSpacing: `${t.tracking}em`,
    textTransform: t.uppercase ? "uppercase" : undefined,
    fontStyle: t.italic ? "italic" : undefined,
    color: t.fg,
  };
  return (
    <div className="grid overflow-hidden rounded-lg border border-line-subtle md:grid-cols-5">
      <div className="flex min-h-56 flex-col justify-between gap-6 p-6 md:col-span-3" style={{ background: t.bg, color: t.fg }}>
        <span className="text-[88px] leading-none" style={display}>
          Aa
        </span>
        <div>
          <p className="text-[28px] leading-[1.1] text-balance" style={display}>
            The quick brown fox jumps over the lazy dog
          </p>
          <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed" style={{ fontFamily: previewFonts[t.body], color: t.muted }}>
            Body text sits at 16 to 18px with a line height around 1.6 and no more than 65 characters per line.
          </p>
        </div>
      </div>
      <dl className="grid content-start gap-5 border-t border-line-subtle bg-surface-1 p-6 text-sm md:col-span-2 md:border-t-0 md:border-l">
        <div>
          <dt className="type-eyebrow text-fg-subtle">Display</dt>
          <dd className="mt-1.5 text-fg">{fontAdvice[t.display].names}</dd>
          <dd className="mt-1 font-mono text-xs text-fg-muted">
            weight {t.weight} · tracking {t.tracking}em{t.uppercase ? " · uppercase" : ""}{t.italic ? " · italic" : ""}
          </dd>
        </div>
        <div>
          <dt className="type-eyebrow text-fg-subtle">Body</dt>
          <dd className="mt-1.5 text-fg">{fontAdvice[t.body].names}</dd>
          <dd className="mt-1 font-mono text-xs text-fg-muted">16–18px · line height 1.6</dd>
        </div>
      </dl>
    </div>
  );
}

export function ShapeSpecimen({ tokens: t }: { tokens: StyleTokens }) {
  const cardRadius = t.radius >= 999 ? 24 : t.radius;
  const controlRadius = t.radius >= 999 ? 999 : Math.max(t.radius - 4, 0);
  const border = t.borderWidth ? `${t.borderWidth}px solid ${t.border}` : undefined;
  return (
    <div className="grid overflow-hidden rounded-lg border border-line-subtle md:grid-cols-5">
      <div
        className="relative flex min-h-56 items-center justify-center gap-6 p-8 md:col-span-3"
        style={{ background: t.bg, backgroundImage: backdropValue(t, px) }}
      >
        <div
          className="grid w-44 gap-3 p-4"
          style={{
            background: t.surface,
            border,
            borderRadius: cardRadius,
            boxShadow: shadowValue(t, px),
            backdropFilter: t.glass ? "blur(18px) saturate(1.4)" : undefined,
          }}
        >
          <span className="h-2 w-3/4 rounded-full" style={{ background: t.muted, opacity: 0.35 }} />
          <span className="h-2 w-1/2 rounded-full" style={{ background: t.muted, opacity: 0.35 }} />
          <span
            className="mt-2 inline-flex h-8 items-center justify-center text-xs font-semibold"
            style={{
              background: t.accent,
              color: t.accentFg,
              borderRadius: controlRadius,
              border: t.borderWidth > 1 ? `${t.borderWidth}px solid ${t.mode === "dark" ? t.border : t.fg}` : undefined,
              boxShadow: t.shadow === "hard" || t.shadow === "bevel" ? shadowValue(t, px) : undefined,
            }}
          >
            Button
          </span>
        </div>
      </div>
      <dl className="grid content-start gap-5 border-t border-line-subtle bg-surface-1 p-6 text-sm md:col-span-2 md:border-t-0 md:border-l">
        <div>
          <dt className="type-eyebrow text-fg-subtle">Corners</dt>
          <dd className="mt-1.5 font-mono text-xs text-fg">
            {t.radius >= 999 ? "card 24px · control full pill" : `card ${t.radius}px · control ${controlRadius}px`}
          </dd>
        </div>
        <div>
          <dt className="type-eyebrow text-fg-subtle">Borders</dt>
          <dd className="mt-1.5 font-mono text-xs text-fg">{t.borderWidth ? `${t.borderWidth}px` : "none"}</dd>
        </div>
        <div>
          <dt className="type-eyebrow text-fg-subtle">Depth</dt>
          <dd className="mt-1.5 text-fg-muted">{shadowNotes[t.shadow]}</dd>
        </div>
        <div>
          <dt className="type-eyebrow text-fg-subtle">Background</dt>
          <dd className="mt-1.5 text-fg-muted">{backdropNotes[t.backdrop]}</dd>
        </div>
      </dl>
    </div>
  );
}
