import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Window({
  title,
  actions,
  children,
  className,
}: {
  title?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-line bg-surface-2", className)}>
      <div className="flex h-11 items-center gap-3 border-b border-line-subtle pr-1.5 pl-4">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </div>
        <div className="min-w-0 flex-1 truncate font-mono text-[13px] text-fg-muted">{title}</div>
        {actions}
      </div>
      {children}
    </div>
  );
}
