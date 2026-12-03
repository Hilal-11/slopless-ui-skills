import { cn } from "@/lib/utils";

/** Bars aligned to a redline: the mark is an alignment guide. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-6", className)}>
      <rect x="3" y="2" width="2" height="20" rx="1" fill="var(--brand)" />
      <rect x="8" y="5" width="13" height="6" rx="1.5" fill="currentColor" />
      <rect x="8" y="13" width="8" height="6" rx="1.5" fill="currentColor" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 text-fg-strong">
      <LogoMark />
      <span className="font-display text-lg font-semibold tracking-[-0.03em]">SloplessUI</span>
    </span>
  );
}
