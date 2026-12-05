"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FocusEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StyleScreen } from "@/components/styles/screen";
import { ButtonLink } from "@/components/ui/button";
import { getStyle, styles } from "@/lib/styles/catalog";
import { previewFontVariables } from "@/lib/styles/fonts";
import type { StyleSkill } from "@/lib/styles/types";
import { cn } from "@/lib/utils";

const HOLD_MS = 4000;
const COLUMNS = 5;
const ROWS = 5;
const GAP = 20;
const PAD = 6; // frame padding around each preview

/** 25 skills that look different from their neighbours, laid out row by row. */
const slugs = [
  "minimal-ui", "cyberpunk-ui", "editorial-ui", "glassmorphism-ui", "retro-90s-ui",
  "luxury-ui", "swiss-ui", "neo-brutalism-ui", "aurora-ui", "newspaper-ui",
  "y2k-ui", "fintech-ui", "devtool-noir-ui", "scandinavian-ui", "pop-art-ui",
  "botanical-ui", "terminal-ui", "pastel-ui", "dark-premium-ui", "bento-grid-ui",
  "art-deco-ui", "conversational-ui", "memphis-ui", "japanese-minimal-ui", "ecommerce-ui",
];

/** Every other column sits half a tile lower, so the wall reads as staggered. */
const columnShift = (column: number) => (column % 2 === 1 ? 0.5 : 0);

const motionQuery = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = () => matchMedia(motionQuery).matches;
function subscribeReducedMotion(onChange: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

interface Tile {
  index: number;
  style: StyleSkill;
  x: number;
  y: number;
}

function layout(width: number) {
  // Each tile is a 1px border and PAD around a 16:10 preview.
  const previewHeight = (width - PAD * 2 - 2) * (10 / 16);
  const height = previewHeight + PAD * 2 + 2;
  const tiles: Tile[] = slugs.map((slug, index) => {
    const style = getStyle(slug);
    if (!style) throw new Error(`Skill wall lists an unknown style: ${slug}`);
    const column = index % COLUMNS;
    const row = Math.floor(index / COLUMNS);
    return {
      index,
      style,
      x: column * (width + GAP),
      y: (row + columnShift(column)) * (height + GAP),
    };
  });
  const wallWidth = COLUMNS * (width + GAP) - GAP;
  const wallHeight = (ROWS + 0.5) * (height + GAP) - GAP;
  return { tiles, height, wallWidth, wallHeight };
}

/** Visits every tile once, jumping across the wall instead of walking to the neighbour. */
function spread<T>(items: T[]): T[] {
  const n = items.length;
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const step = [5, 3, 7, 2].find((k) => k < n && gcd(k, n) === 1) ?? 1;
  return items.map((_, i) => items[(i * step) % n]);
}

export function SkillWall() {
  const box = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const [step, setStep] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    resize.observe(element);
    const view = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    if (section.current) view.observe(section.current);
    return () => {
      resize.disconnect();
      view.disconnect();
    };
  }, []);

  const tileWidth = size && size.width < 640 ? 300 : 420;
  const { tiles, height: tileHeight, wallWidth, wallHeight } = useMemo(() => layout(tileWidth), [tileWidth]);

  /** Where the wall must sit for a tile to be at the exact centre of the box. */
  const offsetFor = (tile: Tile) =>
    size
      ? {
          x: size.width / 2 - (tile.x + tileWidth / 2),
          y: size.height / 2 - (tile.y + tileHeight / 2),
        }
      : { x: 0, y: 0 };

  // Only tiles that can be centred while the wall still covers the whole box.
  const candidates = useMemo(() => {
    if (!size) return [];
    const fits = tiles.filter((tile) => {
      const x = size.width / 2 - (tile.x + tileWidth / 2);
      const y = size.height / 2 - (tile.y + tileHeight / 2);
      return x <= 0 && y <= 0 && x >= size.width - wallWidth && y >= size.height - wallHeight;
    });
    return spread(fits);
  }, [size, tiles, tileWidth, tileHeight, wallWidth, wallHeight]);

  const active = candidates.length ? candidates[step % candidates.length] : undefined;
  const running = inView && !hovering && !reduced && candidates.length > 1;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep((value) => value + 1), HOLD_MS);
    return () => clearTimeout(timer);
  }, [running, step]);

  const offset = active ? offsetFor(active) : { x: 0, y: 0 };

  // Keyboard users move the wall by tabbing; pointer focus (a click) just follows the link.
  const focusTile = (tile: Tile, event: FocusEvent<HTMLAnchorElement>) => {
    if (!event.currentTarget.matches(":focus-visible")) return;
    const position = candidates.indexOf(tile);
    if (position >= 0) setStep(position);
  };

  return (
    <section
      ref={section}
      aria-labelledby="skill-wall-title"
      className={cn("relative overflow-hidden py-24 lg:min-h-[820px] lg:py-0", previewFontVariables)}
    >
      <div className="container-page relative z-10 lg:flex lg:min-h-[820px] lg:items-center">
        <div className="lg:w-[40%] lg:pr-8">
          <Link
            href="/skills"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface-1 py-1 pr-3 pl-1 text-[13px] text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <span className="rounded-full bg-fg-strong px-2 py-0.5 text-[11px] font-semibold text-canvas">Catalog</span>
            <span className="font-medium text-fg">{styles.length} UI styles</span>
            <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <h2 id="skill-wall-title" className="type-h1 mt-6 text-fg-strong">
            A skill for every style your product needs.
          </h2>
          <p className="type-lead mt-5 max-w-[46ch] text-fg-muted">
            Swiss, editorial, glass, neo-brutalist and more. Each skill gives{" "}
            <span className="text-fg">Claude Code</span>, <span className="text-fg">Cursor</span>,{" "}
            <span className="text-fg">Codex</span> or any agent the tokens, type and rules for one look, so every
            screen it writes stays in that style.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/skills" size="lg" arrow>
              Browse skills
            </ButtonLink>
            <ButtonLink href="/showcase" size="lg" variant="secondary">
              See the showcase
            </ButtonLink>
          </div>
        </div>
      </div>

      <div
        ref={box}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className="relative mt-14 h-[460px] overflow-hidden mask-y-from-85% mask-y-to-100% sm:h-[560px] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[42%] lg:mt-0 lg:h-auto lg:mask-l-from-85% lg:mask-l-to-100%"
      >
        <ul
          aria-label="Style skills"
          className={cn(
            "absolute top-0 left-0 transition-[translate,opacity] duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none",
            size ? "opacity-100" : "opacity-0",
          )}
          style={{ width: wallWidth, height: wallHeight, translate: `${offset.x}px ${offset.y}px` }}
        >
          {tiles.map((tile) => {
            const isActive = tile === active;
            return (
              <li key={tile.style.slug} className="absolute" style={{ left: tile.x, top: tile.y, width: tileWidth }}>
                <Link
                  href={`/docs/skills/${tile.style.slug}`}
                  onFocus={(event) => focusTile(tile, event)}
                  aria-label={`${tile.style.name} skill docs`}
                  className={cn(
                    "block rounded-[22px] border transition-[opacity,filter,border-color,background-color,scale] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] outline-offset-4 motion-reduce:transition-none",
                    isActive
                      ? "border-line-strong bg-surface-3 opacity-100 shadow-float"
                      : "scale-[0.96] border-line-subtle bg-surface-1 opacity-35 saturate-[0.55] hover:opacity-70",
                  )}
                  style={{ padding: PAD }}
                >
                  <div className="overflow-hidden rounded-[16px]">
                    <StyleScreen tokens={tile.style.tokens} kind={tile.style.examples[tile.index % tile.style.examples.length]} lite />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
