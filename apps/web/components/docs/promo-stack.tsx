"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { GitHubMark } from "@/components/site/github-mark";
import { Pattern } from "@/components/ui/pattern";
import { cn } from "@/lib/utils";

/** Colours for the pixel button (see .btn-primary in globals.css). Leave out to use the theme's own. */
type ButtonColors = { from: string; to: string; text: string; edge: string; rim: string; glow: string };

const buttonVars = (colors?: ButtonColors) =>
  colors
    ? ({
        "--btn-from": colors.from,
        "--btn-to": colors.to,
        "--btn-text": colors.text,
        "--btn-edge": colors.edge,
        "--btn-rim": colors.rim,
        "--btn-glow": colors.glow,
        "--btn-texture": "0.35",
      } as CSSProperties)
    : undefined;

/** A product's own logo tile, from /public/products/icons. */
function BrandIcon({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={36}
      height={36}
      className="size-[18px] shrink-0 rounded-[5px] object-cover shadow-[0_1px_2px_rgb(0_0_0/0.25)] ring-1 ring-white/30"
    />
  );
}

const projects: {
  id: string;
  label: string;
  title: string;
  description: string;
  href: string;
  action: string;
  icon: ReactNode;
  image: string;
  colors?: ButtonColors;
}[] = [
  {
    id: "localhostui",
    label: "LocalhostUI",
    title: "AI-native UI components",
    description: "Prompt composers, streaming messages, voice orbs and landing blocks for React. MIT licensed.",
    href: "https://localhostui.com/?ref=sloplessui",
    action: "Explore components",
    icon: <BrandIcon src="/products/icons/localhostui.svg" />,
    image: "/promo/localhostui.webp",
    colors: { from: "#ff8a3d", to: "#ef560f", text: "#ffffff", edge: "rgb(255 255 255 / 0.45)", rim: "rgb(120 40 0 / 0.55)", glow: "rgb(239 86 15 / 0.35)" },
  },
  {
    id: "snaplnk",
    label: "SnapLnk",
    title: "Short links with analytics",
    description: "Short links, QR codes and link-in-bio pages in one dashboard. See who clicks, from where and when.",
    href: "https://snaplnk.pro/?ref=sloplessui",
    action: "Shorten a link",
    icon: <BrandIcon src="/products/icons/snaplnk.svg" />,
    image: "/promo/snaplnk.webp",
  },
  {
    id: "prettybills",
    label: "PrettyBills",
    title: "Invoices, paid faster",
    description: "GST-ready invoices in 30 seconds from beautiful templates. Share on WhatsApp, get paid by UPI.",
    href: "https://pretty-bills-pro.vercel.app/?ref=sloplessui",
    action: "Create a free invoice",
    icon: <BrandIcon src="/products/icons/prettybills.png" />,
    image: "/promo/prettybills.webp",
    colors: { from: "#5b7cff", to: "#2f55f5", text: "#ffffff", edge: "rgb(255 255 255 / 0.42)", rim: "rgb(20 30 120 / 0.55)", glow: "rgb(47 85 245 / 0.35)" },
  },
  {
    id: "opensource",
    label: "Open source",
    title: "Built in the open",
    description: "LocalhostUI, SloplessUI, SnapLnk and PrettyBills are all open source. Read the code or send a PR.",
    href: "https://github.com/Hilal-11?tab=repositories",
    action: "Browse repositories",
    icon: <GitHubMark className="size-[18px]" />,
    image: "/promo/opensource.webp",
    colors: { from: "#3d3d3d", to: "#121212", text: "#fafafa", edge: "rgb(255 255 255 / 0.3)", rim: "rgb(0 0 0 / 0.6)", glow: "rgb(0 0 0 / 0.3)" },
  },
  {
    id: "github",
    label: "@Hilal-11",
    title: "Follow along on GitHub",
    description: "A self-taught software engineer building UI tools, developer products and open-source components.",
    href: "https://github.com/Hilal-11",
    action: "Follow on GitHub",
    icon: <GitHubMark className="size-[18px]" />,
    image: "/promo/github.webp",
    colors: { from: "#3fb950", to: "#238636", text: "#ffffff", edge: "rgb(255 255 255 / 0.38)", rim: "rgb(10 60 20 / 0.55)", glow: "rgb(35 134 54 / 0.35)" },
  },
];

const INTERVAL_MS = 6000;
/** How many cards peek out behind the front one. */
const VISIBLE_BEHIND = 2;
/** How many cards get the pixel pattern behind their screenshot, picked at random per visit. */
const PATTERNED = 2;

/**
 * Cards for the maker's other projects, stacked under "On this page" in the docs.
 * The front card changes every few seconds; hover or focus pauses it, and the arrows
 * pick one directly. Screenshots live in /public/promo.
 */
export function PromoStack() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [patterned, setPatterned] = useState<string[]>([]);
  const root = useRef<HTMLElement>(null);
  const count = projects.length;

  const go = useCallback((step: number) => setActive((current) => (current + step + count) % count), [count]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    // Chosen after the first render, so the server and the browser agree on the markup.
    const frame = requestAnimationFrame(() => {
      update();
      const ids = projects.map((project) => project.id).sort(() => Math.random() - 0.5);
      setPatterned(ids.slice(0, PATTERNED));
    });
    return () => {
      cancelAnimationFrame(frame);
      query.removeEventListener("change", update);
    };
  }, []);

  // Advance on a timer, but never while someone is reading, or while the tab is hidden.
  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") go(1);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduced, go, active]);

  return (
    <aside
      ref={root}
      aria-label="More from the maker of SloplessUI"
      className="promo-stack mt-6 border-t border-line-subtle pt-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!root.current?.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[13px] font-medium text-fg">More from the maker</p>
        <div className="flex items-center gap-0.5">
          <button type="button" onClick={() => go(-1)} aria-label="Previous project" className="promo-arrow">
            <ChevronLeft aria-hidden strokeWidth={1.75} className="size-3.5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next project" className="promo-arrow">
            <ChevronRight aria-hidden strokeWidth={1.75} className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Room above the front card for the ones peeking out behind it. */}
      <div className="relative grid pt-4">
        {projects.map((project, index) => {
          const depth = (index - active + count) % count;
          const isFront = depth === 0;
          const isLeaving = depth === count - 1;
          const isHidden = !isFront && !isLeaving && depth > VISIBLE_BEHIND;
          const step = Math.min(depth, VISIBLE_BEHIND + 1);
          return (
            <a
              key={project.id}
              href={project.href}
              target="_blank"
              rel="noopener"
              tabIndex={isFront ? 0 : -1}
              aria-hidden={!isFront}
              className={cn("promo-card group [grid-area:1/1]", isFront && "promo-card--front")}
              style={{
                zIndex: count - depth,
                transform: isLeaving ? "translateY(18px) scale(0.98)" : `translateY(${-step * 10}px) scale(${1 - step * 0.05})`,
                opacity: isLeaving || isHidden ? 0 : 1 - depth * 0.3,
                pointerEvents: isFront ? "auto" : "none",
              }}
            >
              <span className="promo-shot">
                {patterned.includes(project.id) ? <Pattern variant="pixels" className="promo-shot__pattern" /> : null}
                <Image src={project.image} alt="" width={640} height={360} sizes="260px" className="promo-shot__img" />
              </span>
              <span className="block px-1.5 pt-3 pb-1">
                <span className="block text-[12px] text-fg-subtle">{project.label}</span>
                <span className="mt-0.5 block truncate text-[15px] leading-6 font-semibold text-fg">{project.title}</span>
                <span className="mt-1 line-clamp-3 block h-[60px] text-[13px] leading-5 text-fg-muted">
                  {project.description}
                </span>
                <span
                  className="btn-primary mt-3.5 flex h-10 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold"
                  style={buttonVars(project.colors)}
                >
                  <Pattern strength={7} ripple className="btn-texture" />
                  {project.action}
                  {project.icon}
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
