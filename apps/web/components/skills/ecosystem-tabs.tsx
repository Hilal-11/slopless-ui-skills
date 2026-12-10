"use client";

import { ecosystems, type Ecosystem } from "@/lib/skills";
import { cn } from "@/lib/utils";

/** Web, iOS and Android. Ecosystems that are not live yet show "Soon" and cannot be picked. */
export function EcosystemTabs({
  value,
  onChange,
  counts,
}: {
  value: Ecosystem;
  onChange: (value: Ecosystem) => void;
  counts?: Partial<Record<Ecosystem, number>>;
}) {
  return (
    <div role="group" aria-label="Ecosystem" className="flex gap-6 border-b border-line-subtle">
      {ecosystems.map((entry) => {
        const active = value === entry.id;
        return (
          <button
            key={entry.id}
            type="button"
            aria-pressed={active}
            disabled={!entry.live}
            onClick={() => onChange(entry.id)}
            className={cn(
              "relative -mb-px inline-flex h-11 items-center gap-2 border-b text-sm font-medium transition-colors duration-[120ms]",
              active ? "border-fg-strong text-fg-strong" : "border-transparent text-fg-muted hover:text-fg",
              "disabled:cursor-not-allowed disabled:text-fg-subtle disabled:hover:text-fg-subtle",
            )}
          >
            {entry.label}
            {entry.live ? (
              counts?.[entry.id] !== undefined ? (
                <span className="font-mono text-[11px] text-fg-subtle">{counts[entry.id]}</span>
              ) : null
            ) : (
              <span className="rounded-[5px] bg-surface-3 px-1.5 py-px text-[11px] font-medium text-fg-muted">Soon</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
