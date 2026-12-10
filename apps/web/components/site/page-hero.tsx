import type { ReactNode } from "react";
import Link from "next/link";
import { Pattern, type PatternVariant } from "@/components/ui/pattern";

/** Decoration behind the top of a page: the docs pattern and faint light rays, both fading out. */
export function PageBackdrop({ variant }: { variant: PatternVariant }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[560px] overflow-hidden">
      <div className="page-rays absolute inset-0" />
      <div className="page-pattern absolute inset-x-0 top-0 h-[440px]">
        <Pattern variant={variant} glow />
      </div>
    </div>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-5 text-fg-muted">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 ? (
              <span aria-hidden className="text-fg-subtle">
                /
              </span>
            ) : null}
            {item.href ? (
              <Link href={item.href} className="rounded-xs transition-colors duration-100 hover:text-fg-strong">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-fg">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The docs page head: title on the left; description and actions on the right from md up. */
export function PageHead({
  title,
  description,
  actions,
  children,
}: {
  title: ReactNode;
  description: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mt-7 grid gap-x-10 gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] md:items-start">
      <h1 className="type-page text-fg-strong">{title}</h1>
      <div className="grid gap-5 md:pt-1.5">
        <p className="type-body max-w-[30em] text-fg-muted">{description}</p>
        {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
      </div>
      {children ? <div className="md:col-span-2">{children}</div> : null}
    </header>
  );
}
