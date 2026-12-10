"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ecosystems, showcase, showcaseHref, type Ecosystem, type ShowcaseItem } from "@/lib/skills";
import { cn } from "@/lib/utils";

/** Column count by viewport width, matching the breakpoints below. 4 on the server. */
const queries = ["(min-width: 1280px)", "(min-width: 1024px)", "(min-width: 640px)"] as const;
const counts = [4, 3, 2] as const;

function subscribe(callback: () => void) {
  const lists = queries.map((query) => window.matchMedia(query));
  lists.forEach((list) => list.addEventListener("change", callback));
  return () => lists.forEach((list) => list.removeEventListener("change", callback));
}
function columnCount() {
  const index = queries.findIndex((query) => window.matchMedia(query).matches);
  return index === -1 ? 1 : counts[index];
}

/** Each tile goes into the shortest column so far, so the wall stays even. The intro tile starts column one. */
function layout(items: ShowcaseItem[], columns: number) {
  const cols: ShowcaseItem[][] = Array.from({ length: columns }, () => []);
  const heights = Array.from({ length: columns }, () => 0);
  heights[0] = 0.62; // the intro tile
  for (const item of items) {
    const shortest = heights.indexOf(Math.min(...heights));
    cols[shortest].push(item);
    heights[shortest] += item.height / item.width + 0.04;
  }
  return cols;
}

export function ShowcaseWall() {
  const [ecosystem, setEcosystem] = useState<Ecosystem>("web");
  const columns = useSyncExternalStore(subscribe, columnCount, () => 4);
  const items = showcase.filter((item) => item.ecosystem === ecosystem);
  const cols = layout(items, columns);
  let order = 0;

  return (
    <div className="flex items-start gap-3">
      {cols.map((col, c) => (
        <ul key={c} className="grid min-w-0 flex-1 gap-3">
          {c === 0 ? (
            <li className="flex flex-col justify-end px-1 pt-6 pb-4 sm:pt-10">
              <h1 className="text-2xl font-semibold tracking-[-0.03em] text-fg-strong">Showcase</h1>
              <p className="mt-2 max-w-[34ch] text-sm leading-[1.6] text-fg-muted">
                Real screens built with SloplessUI skills. Open one to see its skill.
              </p>
              <div role="group" aria-label="Ecosystem" className="mt-5 flex flex-wrap gap-2">
                {ecosystems.map((entry) => {
                  const active = ecosystem === entry.id;
                  const total = showcase.filter((item) => item.ecosystem === entry.id).length;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      aria-pressed={active}
                      disabled={!entry.live}
                      onClick={() => setEcosystem(entry.id)}
                      className={cn(
                        "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium transition-colors duration-150",
                        active
                          ? "border-fg-strong bg-fg-strong text-canvas"
                          : "border-line bg-surface-1 text-fg-muted hover:bg-surface-2 hover:text-fg",
                        "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-surface-1 disabled:hover:text-fg-muted",
                      )}
                    >
                      {entry.label}
                      <span className={cn("font-mono text-[11px]", active ? "text-canvas/70" : "text-fg-subtle")}>
                        {entry.live ? total : "Soon"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </li>
          ) : null}
          {col.map((item) => {
            const index = order++;
            return (
              <li key={item.src}>
                <Link
                  href={showcaseHref(item.skill)}
                  aria-label={`${item.project}: ${item.title}. See the ${item.skill} skill`}
                  className="group relative block overflow-hidden rounded-xl border border-line-subtle bg-surface-2 outline-none transition-colors duration-200 hover:border-line focus-visible:ring-2 focus-visible:ring-fg-muted"
                >
                  <Image
                    src={item.src}
                    width={item.width}
                    height={item.height}
                    alt={item.alt}
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    priority={index < 4}
                    className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <Image
                    src={item.icon}
                    width={28}
                    height={28}
                    alt=""
                    className="absolute bottom-2.5 left-2.5 size-7 rounded-md shadow-[0_0_0_1px_rgb(255_255_255/0.2),0_4px_12px_-4px_rgb(0_0_0/0.5)]"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex max-w-[calc(100%-4rem)] translate-y-1 items-center gap-1 rounded-full border border-line bg-surface-1/95 px-2.5 py-1 text-xs font-medium text-fg opacity-0 shadow-[0_4px_12px_-4px_rgb(0_0_0/0.5)] transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <span className="truncate">{item.skill}</span>
                    <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5 shrink-0" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
