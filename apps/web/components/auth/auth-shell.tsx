import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { site } from "@/lib/site";

/** A faint guide line that fades out at both ends. */
function Guide({ vertical, className }: { vertical?: boolean; className: string }) {
  return (
    <span
      aria-hidden
      className={className}
      style={{
        background: `linear-gradient(${vertical ? "to bottom" : "to right"}, transparent, var(--line) 18%, var(--line) 82%, transparent)`,
      }}
    />
  );
}

/** A small plus where two guides cross. */
function Cross({ className }: { className: string }) {
  return (
    <span aria-hidden className={`absolute size-[11px] ${className}`}>
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-line-strong" />
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-line-strong" />
    </span>
  );
}

/**
 * Sign-in and sign-up frame: a narrow column marked by guide lines, with the card
 * held between two horizontal guides and crosses where they meet.
 */
export function AuthShell({
  title,
  description,
  footer,
  children,
}: {
  title: string;
  description: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip bg-canvas">
      <div className="relative mx-auto flex w-full max-w-[460px] flex-1 flex-col px-4 sm:px-0">
        <Guide vertical className="pointer-events-none absolute inset-y-0 left-0 hidden w-px sm:block" />
        <Guide vertical className="pointer-events-none absolute inset-y-0 right-0 hidden w-px sm:block" />

        <div className="flex flex-1 flex-col justify-center py-12 sm:py-16">
          <Link href="/" aria-label={`${site.name} home`} className="mx-auto mb-10 flex rounded-sm">
            <Logo />
          </Link>

          <header className="px-2 text-center">
            <h1 className="text-2xl leading-tight font-semibold tracking-[-0.04em] text-fg-strong">{title}</h1>
            <p className="mx-auto mt-2.5 max-w-[30ch] text-[15px] leading-6 text-fg-muted">{description}</p>
          </header>

          <div className="relative mt-8 sm:p-3">
            <Guide className="pointer-events-none absolute top-0 left-1/2 hidden h-px w-screen -translate-x-1/2 sm:block" />
            <Guide className="pointer-events-none absolute bottom-0 left-1/2 hidden h-px w-screen -translate-x-1/2 sm:block" />
            <Cross className="top-0 left-0 hidden -translate-x-1/2 -translate-y-1/2 sm:block" />
            <Cross className="top-0 right-0 hidden translate-x-1/2 -translate-y-1/2 sm:block" />
            <Cross className="bottom-0 left-0 hidden -translate-x-1/2 translate-y-1/2 sm:block" />
            <Cross className="right-0 bottom-0 hidden translate-x-1/2 translate-y-1/2 sm:block" />

            <div className="rounded-2xl border border-line bg-surface-1 p-6 shadow-highlight sm:p-8">{children}</div>
          </div>

          <p className="mt-8 text-center text-sm text-fg-muted">{footer}</p>
        </div>
      </div>
    </div>
  );
}
