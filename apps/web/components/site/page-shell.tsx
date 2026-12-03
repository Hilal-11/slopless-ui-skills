import type { ReactNode } from "react";

/** Shared frame for the secondary routes. */
export function PageShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="container-page pt-16 pb-24 lg:pt-24 lg:pb-36">
      <header className="max-w-3xl">
        <h1 className="type-h1 text-fg-strong">{title}</h1>
        <p className="type-lead mt-5 max-w-[60ch] text-fg-muted">{description}</p>
      </header>
      {children ? <div className="mt-12 lg:mt-16">{children}</div> : null}
    </div>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-[65ch] space-y-5 text-base leading-relaxed text-fg-muted [&_h2]:pt-6 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-fg-strong">
      {children}
    </div>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-[72ch] rounded-lg border border-line bg-surface-2 px-5 py-4 text-[15px] leading-relaxed text-fg-muted">
      {children}
    </div>
  );
}
