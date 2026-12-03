"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyButton({ value, className }: { value: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      aria-label="Copy to clipboard"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
        } catch {
          // Clipboard access denied: leave the button as it was.
        }
      }}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-fg-muted transition-colors duration-[120ms] hover:bg-surface-4 hover:text-fg active:scale-[0.98]",
        className,
      )}
    >
      {copied ? (
        <Check aria-hidden strokeWidth={1.5} className="size-4 text-success" />
      ) : (
        <Copy aria-hidden strokeWidth={1.5} className="size-4" />
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
