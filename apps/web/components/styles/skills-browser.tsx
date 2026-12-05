"use client";

import { useDeferredValue, useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { StyleCard } from "@/components/styles/style-card";
import { categories, styles } from "@/lib/styles/catalog";
import { ecosystems, type Ecosystem, type StyleSkill } from "@/lib/styles/types";
import { cn } from "@/lib/utils";

type Theme = "any" | "light" | "dark";
type Status = "all" | "available";

const chip =
  "inline-flex h-8 shrink-0 items-center gap-2 rounded-full border px-3 text-[13px] font-medium transition-colors duration-[120ms] active:scale-[0.98]";

function matches(style: StyleSkill, query: string) {
  if (!query) return true;
  const haystack = [style.name, style.slug, style.style, style.summary, ...style.bestFor]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string; count?: number }[];
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex shrink-0 gap-0.5 rounded-full bg-surface-3 p-1">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors duration-[120ms]",
              active ? "bg-canvas text-fg shadow-highlight" : "text-fg-muted hover:text-fg",
            )}
          >
            {option.label}
            {option.count !== undefined ? (
              <span className={cn("font-mono text-[11px]", active ? "text-fg-muted" : "text-fg-subtle")}>{option.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/** Reads the filters from the URL once, then keeps the URL in step so a filtered view can be shared. */
function useUrlFilters() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [ecosystem, setEcosystem] = useState<Ecosystem>("web");
  const [theme, setTheme] = useState<Theme>("any");
  const [status, setStatus] = useState<Status>("all");
  const ready = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromCategory = params.get("category");
    const fromTheme = params.get("theme");
    // Reading the URL has to wait until after hydration, so the server and client markup match.
    /* eslint-disable react-hooks/set-state-in-effect */
    setQuery(params.get("q") ?? "");
    if (fromCategory && categories.some((entry) => entry.slug === fromCategory)) setCategory(fromCategory);
    if (fromTheme === "light" || fromTheme === "dark") setTheme(fromTheme);
    if (params.get("status") === "available") setStatus("available");
    /* eslint-enable react-hooks/set-state-in-effect */
    ready.current = true;
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category !== "all") params.set("category", category);
    if (theme !== "any") params.set("theme", theme);
    if (status !== "all") params.set("status", status);
    const search = params.toString();
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
  }, [query, category, theme, status]);

  return { query, setQuery, category, setCategory, ecosystem, setEcosystem, theme, setTheme, status, setStatus };
}

export function SkillsBrowser() {
  const f = useUrlFilters();
  const deferredQuery = useDeferredValue(f.query.trim());
  const input = useRef<HTMLInputElement>(null);

  // "/" focuses search, as on most catalogs.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key !== "/" || target.closest("input, textarea, [contenteditable]")) return;
      event.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const inEcosystem = styles.filter((style) => style.platforms.includes(f.ecosystem));
  const passes = (style: StyleSkill, skip?: "theme" | "status" | "category") =>
    (skip === "category" || f.category === "all" || style.category === f.category) &&
    (skip === "theme" || f.theme === "any" || style.tokens.mode === f.theme) &&
    (skip === "status" || f.status === "all" || style.status === "available") &&
    matches(style, deferredQuery);

  const visible = inEcosystem.filter((style) => passes(style));
  // Each count shows what you would get by picking that option, given the other filters.
  const count = (skip: "theme" | "status" | "category", test: (style: StyleSkill) => boolean) =>
    inEcosystem.filter((style) => passes(style, skip) && test(style)).length;

  const filtering = deferredQuery !== "" || f.category !== "all" || f.theme !== "any" || f.status !== "all";
  const reset = () => {
    f.setQuery("");
    f.setCategory("all");
    f.setTheme("any");
    f.setStatus("all");
  };

  return (
    <div>
      <div role="group" aria-label="Ecosystem" className="flex gap-6 border-b border-line-subtle">
        {ecosystems.map((entry) => {
          const active = f.ecosystem === entry.id;
          return (
            <button
              key={entry.id}
              type="button"
              aria-pressed={active}
              disabled={!entry.live}
              onClick={() => f.setEcosystem(entry.id)}
              className={cn(
                "relative -mb-px inline-flex h-11 items-center gap-2 border-b text-sm font-medium transition-colors duration-[120ms]",
                active ? "border-fg-strong text-fg-strong" : "border-transparent text-fg-muted hover:text-fg",
                "disabled:cursor-not-allowed disabled:text-fg-subtle disabled:hover:text-fg-subtle",
              )}
            >
              {entry.label}
              {entry.live ? (
                <span className="font-mono text-[11px] text-fg-subtle">
                  {styles.filter((style) => style.platforms.includes(entry.id)).length}
                </span>
              ) : (
                <span className="rounded-[5px] bg-surface-3 px-1.5 py-px text-[11px] font-medium text-fg-muted">Soon</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="sticky top-[72px] z-20 -mx-4 border-b border-line-subtle bg-canvas/95 px-4 pt-4 pb-3 md:top-[84px] md:-mx-6 md:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1 lg:max-w-xs">
            <span className="sr-only">Search styles</span>
            <Search aria-hidden strokeWidth={1.5} className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-fg-subtle" />
            <input
              ref={input}
              type="search"
              value={f.query}
              onChange={(event) => f.setQuery(event.target.value)}
              placeholder={`Search ${inEcosystem.length} styles`}
              className="h-9 w-full rounded-full border border-line bg-surface-2 pr-10 pl-10 text-sm text-fg placeholder:text-fg-subtle transition-colors duration-[120ms] hover:border-line-strong focus:border-line-strong [&::-webkit-search-cancel-button]:hidden"
            />
            {f.query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => f.setQuery("")}
                className="absolute top-1/2 right-1 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-fg-muted hover:bg-surface-4 hover:text-fg"
              >
                <X aria-hidden strokeWidth={1.5} className="size-4" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-[6px] border border-line px-1.5 font-mono text-[11px] text-fg-subtle md:block">
                /
              </kbd>
            )}
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <Segmented
              label="Theme"
              value={f.theme}
              onChange={f.setTheme}
              options={[
                { value: "any", label: "Any theme" },
                { value: "light", label: "Light", count: count("theme", (style) => style.tokens.mode === "light") },
                { value: "dark", label: "Dark", count: count("theme", (style) => style.tokens.mode === "dark") },
              ]}
            />
            <Segmented
              label="Status"
              value={f.status}
              onChange={f.setStatus}
              options={[
                { value: "all", label: "All" },
                { value: "available", label: "Available", count: count("status", (style) => style.status === "available") },
              ]}
            />
          </div>
          <div className="flex items-center gap-3 lg:ml-auto">
            {filtering ? (
              <button type="button" onClick={reset} className="text-[13px] font-medium text-fg-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg">
                Clear filters
              </button>
            ) : null}
            <p className="font-mono text-xs text-fg-subtle" aria-live="polite">
              {visible.length} of {inEcosystem.length}
            </p>
          </div>
        </div>
        <div role="group" aria-label="Category" className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:-mx-6 md:px-6">
          {[{ slug: "all", name: "All categories" }, ...categories].map((entry) => {
            const active = f.category === entry.slug;
            const n = entry.slug === "all" ? count("category", () => true) : count("category", (style) => style.category === entry.slug);
            return (
              <button
                key={entry.slug}
                type="button"
                aria-pressed={active}
                disabled={n === 0 && !active}
                onClick={() => f.setCategory(entry.slug)}
                className={cn(
                  chip,
                  "disabled:pointer-events-none disabled:opacity-40",
                  active ? "border-fg-strong bg-fg-strong text-canvas" : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {entry.name}
                <span className={cn("font-mono text-[11px]", active ? "text-canvas/70" : "text-fg-subtle")}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-start gap-3 py-24">
          <p className="type-section text-fg-strong">
            {deferredQuery ? `No style matches “${deferredQuery}”.` : "No style matches these filters."}
          </p>
          <p className="type-body max-w-[48ch] text-fg-muted">Try a broader word such as “dark”, “serif” or “dashboard”, or clear the filters.</p>
          <button
            type="button"
            onClick={reset}
            className="mt-2 inline-flex h-9 items-center rounded-full border border-line bg-surface-3 px-4 text-sm font-medium text-fg hover:border-line-strong hover:bg-surface-4 active:scale-[0.98]"
          >
            Clear filters
          </button>
        </div>
      ) : filtering ? (
        <ul className="grid gap-x-6 gap-y-12 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((style) => (
            <li key={style.slug}>
              <StyleCard style={style} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid gap-20 pt-12">
          {categories.map((entry, index) => {
            const group = visible.filter((style) => style.category === entry.slug);
            if (group.length === 0) return null;
            return (
              <section key={entry.slug} id={entry.slug} aria-labelledby={`${entry.slug}-title`} className="scroll-mt-56">
                <header className="mb-7 flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
                  <span className="font-mono text-xs text-fg-subtle">{String(index + 1).padStart(2, "0")}</span>
                  <h2 id={`${entry.slug}-title`} className="type-section text-fg-strong">
                    {entry.name}
                  </h2>
                  <p className="text-sm leading-[1.7] text-fg-muted md:ml-auto">{entry.summary}</p>
                </header>
                <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {group.map((style) => (
                    <li key={style.slug}>
                      <StyleCard style={style} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
