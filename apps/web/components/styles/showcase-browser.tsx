"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { StyleScreen } from "@/components/styles/screen";
import { categories, getStyle, showcase } from "@/lib/styles/catalog";
import { exampleKinds, exampleLabels, type ExampleKind } from "@/lib/styles/types";
import { cn } from "@/lib/utils";

const PAGE = 12;

/** Made-up addresses, so each example reads as a different website. */
const addresses: Record<ExampleKind, string> = {
  landing: "fieldnote.app",
  dashboard: "app.ledger.io/overview",
  pricing: "relay.dev/pricing",
  mobile: "pulse.fit",
  article: "themargin.news/design",
  store: "commongoods.shop/new",
  chat: "assistant.chat",
};

const chip =
  "inline-flex h-9 shrink-0 items-center gap-2 rounded-full border px-3.5 text-[13px] font-medium transition-colors duration-[120ms] active:scale-[0.98]";

export function ShowcaseBrowser() {
  const [kind, setKind] = useState<ExampleKind | "all">("all");
  const [category, setCategory] = useState("all");
  const [styleSlug, setStyleSlug] = useState<string | null>(null);
  const [theme, setTheme] = useState<"any" | "light" | "dark">("any");
  const [shown, setShown] = useState(PAGE);
  const ready = useRef(false);

  // Read the filters once after hydration, then keep the URL in step.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromKind = params.get("kind");
    const fromCategory = params.get("category");
    const fromStyle = params.get("style");
    const fromTheme = params.get("theme");
    /* eslint-disable react-hooks/set-state-in-effect */
    if (fromKind && (exampleKinds as readonly string[]).includes(fromKind)) setKind(fromKind as ExampleKind);
    if (fromCategory && categories.some((entry) => entry.slug === fromCategory)) setCategory(fromCategory);
    if (fromStyle && getStyle(fromStyle)) setStyleSlug(fromStyle);
    if (fromTheme === "light" || fromTheme === "dark") setTheme(fromTheme);
    /* eslint-enable react-hooks/set-state-in-effect */
    ready.current = true;
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    const params = new URLSearchParams();
    if (kind !== "all") params.set("kind", kind);
    if (category !== "all") params.set("category", category);
    if (styleSlug) params.set("style", styleSlug);
    if (theme !== "any") params.set("theme", theme);
    const search = params.toString();
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
  }, [kind, category, styleSlug, theme]);

  const pinned = styleSlug ? getStyle(styleSlug) : undefined;
  const inScope = showcase.filter(
    (entry) =>
      (!pinned || entry.style.slug === pinned.slug) &&
      (category === "all" || entry.style.category === category) &&
      (theme === "any" || entry.style.tokens.mode === theme),
  );
  const visible = inScope.filter((entry) => kind === "all" || entry.kind === kind);
  const kindCounts = new Map<string, number>();
  for (const entry of inScope) kindCounts.set(entry.kind, (kindCounts.get(entry.kind) ?? 0) + 1);

  const change = (apply: () => void) => {
    apply();
    setShown(PAGE);
  };

  return (
    <div>
      <div className="sticky top-[72px] z-20 -mx-4 grid gap-3 border-b border-line-subtle bg-canvas/95 px-4 py-4 md:top-[84px] md:-mx-6 md:px-6">
        <div role="group" aria-label="Kind of screen" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:-mx-6 md:px-6">
          {(["all", ...exampleKinds] as const).map((value) => {
            const active = kind === value;
            const count = value === "all" ? inScope.length : (kindCounts.get(value) ?? 0);
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                disabled={count === 0}
                onClick={() => change(() => setKind(value))}
                className={cn(
                  chip,
                  "disabled:pointer-events-none disabled:opacity-40",
                  active ? "border-fg-strong bg-fg-strong text-canvas" : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {value === "all" ? "All screens" : exampleLabels[value]}
                <span className={cn("font-mono text-[11px]", active ? "text-canvas/70" : "text-fg-subtle")}>{count}</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="relative">
            <span className="sr-only">Category</span>
            <select
              value={category}
              onChange={(event) => change(() => setCategory(event.target.value))}
              className="h-9 appearance-none rounded-full border border-line bg-surface-2 pr-9 pl-3.5 text-[13px] font-medium text-fg transition-colors hover:border-line-strong"
            >
              <option value="all">All categories</option>
              {categories.map((entry) => (
                <option key={entry.slug} value={entry.slug}>
                  {entry.name}
                </option>
              ))}
            </select>
            <span aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-1.5 -translate-y-[70%] rotate-45 border-r border-b border-fg-muted" />
          </label>
          <div role="group" aria-label="Theme" className="inline-flex gap-0.5 rounded-full bg-surface-3 p-1">
            {(["any", "light", "dark"] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={theme === value}
                onClick={() => change(() => setTheme(value))}
                className={cn(
                  "h-7 rounded-full px-3 text-[13px] font-medium transition-colors duration-[120ms]",
                  theme === value ? "bg-canvas text-fg shadow-highlight" : "text-fg-muted hover:text-fg",
                )}
              >
                {value === "any" ? "Any theme" : value === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>
          {pinned ? (
            <button
              type="button"
              onClick={() => change(() => setStyleSlug(null))}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-surface-3 pr-2 pl-3.5 text-[13px] font-medium text-fg transition-colors hover:bg-surface-4"
            >
              Style: {pinned.name}
              <span className="sr-only">, remove filter</span>
              <X aria-hidden strokeWidth={1.5} className="size-4 text-fg-muted" />
            </button>
          ) : null}
          <p className="ml-auto font-mono text-xs text-fg-subtle" aria-live="polite">
            {Math.min(shown, visible.length)} of {visible.length} screens
          </p>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-start gap-4 py-24">
          <p className="type-section text-fg-strong">No screens match these filters.</p>
          <button
            type="button"
            onClick={() =>
              change(() => {
                setKind("all");
                setCategory("all");
                setStyleSlug(null);
                setTheme("any");
              })
            }
            className="inline-flex h-9 items-center rounded-full border border-line bg-surface-3 px-4 text-sm font-medium text-fg hover:border-line-strong hover:bg-surface-4 active:scale-[0.98]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="grid gap-x-8 gap-y-14 pt-10 lg:grid-cols-2">
          {visible.slice(0, shown).map((entry) => (
            <li key={entry.id} className="reveal [content-visibility:auto] [contain-intrinsic-block-size:auto_480px]">
              <Link href={`/skills/${entry.style.slug}`} className="group block rounded-[20px] outline-offset-4">
                <div className="overflow-hidden rounded-[16px] border border-line-subtle bg-surface-1 transition-[border-color] duration-200 group-hover:border-line-strong">
                  <div aria-hidden className="flex h-9 items-center gap-3 border-b border-line-subtle px-3.5">
                    <span className="flex gap-1.5">
                      <span className="size-2 rounded-full bg-line-strong" />
                      <span className="size-2 rounded-full bg-line-strong" />
                      <span className="size-2 rounded-full bg-line-strong" />
                    </span>
                    <span className="mx-auto truncate rounded-sm bg-surface-3 px-3 py-0.5 font-mono text-[11px] text-fg-subtle">
                      {addresses[entry.kind]}
                    </span>
                    <span className="w-[42px]" />
                  </div>
                  <StyleScreen tokens={entry.style.tokens} kind={entry.kind} lite />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4 px-1">
                  <div>
                    <p className="text-[15px] leading-6 font-semibold tracking-[-0.02em] text-fg-strong">
                      {entry.style.name} <span className="font-normal text-fg-subtle">·</span>{" "}
                      <span className="font-medium tracking-[-0.01em] text-fg-muted">{exampleLabels[entry.kind]}</span>
                    </p>
                    <p className="mt-1 text-sm leading-[1.6] text-fg-muted">{entry.style.summary}</p>
                  </div>
                  <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-fg-muted transition-colors group-hover:text-fg">
                    View skill
                    <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {shown < visible.length ? (
        <div className="mt-16 flex justify-center">
          <button
            type="button"
            onClick={() => setShown((value) => value + PAGE)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface-3 px-5 text-sm font-medium text-fg shadow-highlight transition-colors hover:border-line-strong hover:bg-surface-4 active:scale-[0.98]"
          >
            Show {Math.min(PAGE, visible.length - shown)} more
          </button>
        </div>
      ) : null}
    </div>
  );
}
