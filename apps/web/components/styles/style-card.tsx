import Link from "next/link";
import { StyleScreen } from "@/components/styles/screen";
import { Badge } from "@/components/ui/badge";
import type { StyleSkill } from "@/lib/styles/types";
import { cn } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: StyleSkill["status"]; className?: string }) {
  return (
    <Badge tone={status === "available" ? "success" : "neutral"} className={className}>
      {status === "available" ? "Available" : "Planned"}
    </Badge>
  );
}

/** The whole card is one link. The preview is decoration; the text says what it is. */
export function StyleCard({ style, className }: { style: StyleSkill; className?: string }) {
  return (
    <Link
      href={`/skills/${style.slug}`}
      className={cn(
        "reveal group flex flex-col gap-4 rounded-[18px] outline-offset-4 [content-visibility:auto] [contain-intrinsic-block-size:auto_340px]",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[14px] border border-line-subtle bg-surface-2 transition-[border-color] duration-200 group-hover:border-line-strong">
        <StyleScreen
          tokens={style.tokens}
          kind={style.examples[0]}
          lite
          className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </div>
      <div className="px-0.5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[15px] leading-6 font-semibold tracking-[-0.02em] text-fg-strong">{style.name}</h3>
          <StatusBadge status={style.status} />
        </div>
        <p className="mt-0.5 font-mono text-xs text-fg-subtle">{style.slug}</p>
        <p className="mt-2 line-clamp-2 text-sm leading-[1.6] text-fg-muted">{style.summary}</p>
      </div>
    </Link>
  );
}
