"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

function CopyCode({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    const code = ref.current?.closest("figure")?.querySelector("pre")?.textContent;
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      // Clipboard access denied: leave the button as it was.
    }
  }

  return (
    <div ref={ref} className={className}>
      <button
        type="button"
        aria-label="Copy code"
        onClick={copy}
        className="inline-flex size-8 items-center justify-center rounded-sm text-fg-muted transition-colors duration-100 hover:bg-fg-strong/[0.08] hover:text-fg-strong"
      >
        {copied ? (
          <Check aria-hidden strokeWidth={2} className="size-3.5 text-success" />
        ) : (
          <Copy aria-hidden strokeWidth={2} className="size-3.5" />
        )}
        <span className="sr-only" aria-live="polite">
          {copied ? "Copied" : ""}
        </span>
      </button>
    </div>
  );
}

export function CodePre({ children, ...props }: ComponentProps<typeof CodeBlock>) {
  return (
    <CodeBlock
      {...props}
      allowCopy={false}
      Actions={({ className }) => <CopyCode className={cn(className, "backdrop-blur-none")} />}
    >
      <Pre>{children}</Pre>
    </CodeBlock>
  );
}
