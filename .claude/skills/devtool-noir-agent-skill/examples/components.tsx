/**
 * Devtool Noir — reference components (React + Tailwind CSS v4).
 * Requires the theme in `tokens.css`. Icons are inline SVG to stay dependency-free;
 * in a real project use one outline icon set (e.g. lucide-react, stroke 1.5).
 */
"use client";

import { useState, type ComponentProps, type ReactNode } from "react";

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

/* ---------- Icons ---------- */

const ArrowRight = (p: ComponentProps<"svg">) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...p}>
    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Chevron = (p: ComponentProps<"svg">) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...p}>
    <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CopyIcon = (p: ComponentProps<"svg">) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...p}>
    <rect x="5" y="5" width="8" height="8" rx="1.5" />
    <path d="M3 10.5V4.5A1.5 1.5 0 0 1 4.5 3h6" strokeLinecap="round" />
  </svg>
);
const CheckIcon = (p: ComponentProps<"svg">) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...p}>
    <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- Button ---------- */

type ButtonVariant = "primary" | "primary-dark" | "secondary" | "ghost";

const buttonStyles: Record<ButtonVariant, string> = {
  primary: "rounded-full bg-text-strong text-canvas hover:bg-text",
  "primary-dark":
    "rounded-[12px] bg-surface-3 text-text-strong border border-border shadow-highlight hover:bg-surface-4",
  secondary: "rounded-full bg-surface-3 text-text hover:bg-surface-4",
  ghost: "rounded-full text-text-muted hover:text-text",
};

export function Button({
  variant = "primary",
  arrow,
  loading,
  className,
  children,
  disabled,
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant; arrow?: boolean; loading?: boolean }) {
  return (
    <button
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        "group inline-flex h-10 items-center justify-center gap-2 px-5 text-sm font-medium",
        "transition-[background-color,color,transform] duration-[120ms] active:scale-[0.98]",
        "disabled:pointer-events-none disabled:opacity-40",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        buttonStyles[variant],
        className,
      )}
      {...props}
    >
      {children}
      {loading ? (
        <span className="size-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" />
      ) : arrow ? (
        <ArrowRight className="size-4 transition-transform duration-[120ms] group-hover:translate-x-0.5" />
      ) : null}
    </button>
  );
}

export function LearnMore({
  href,
  children = "Learn more",
}: {
  href: string;
  children?: ReactNode;
}) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-1 text-sm font-medium text-accent hover:brightness-110"
    >
      {children}
      <Chevron className="size-3.5 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

/* ---------- Badges ---------- */

type Status = "success" | "info" | "warning" | "danger" | "violet" | "neutral";

const statusStyles: Record<Status, string> = {
  success: "bg-success-soft text-success",
  info: "bg-info-soft text-info",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  violet: "bg-violet-soft text-violet",
  neutral: "bg-surface-3 text-text-muted",
};

export function StatusBadge({ status, children }: { status: Status; children: ReactNode }) {
  return (
    <span
      className={cx(
        "inline-flex h-[22px] items-center rounded-sm px-2 text-xs font-medium",
        statusStyles[status],
      )}
    >
      {children}
    </span>
  );
}

export function AnnouncementPill({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 p-1 pr-3 text-[13px] text-text-muted transition-colors hover:border-border-strong hover:text-text"
    >
      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-4 px-2 py-0.5 text-xs font-medium text-text">
        <span className="size-1.5 rounded-full bg-success" aria-hidden />
        {label}
      </span>
      {children}
      <ArrowRight className="size-3.5" />
    </a>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

/* ---------- Copy button ---------- */

export function CopyButton({ value, className }: { value: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : "Copy to clipboard"}
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className={cx(
        "inline-flex size-8 items-center justify-center rounded-md text-text-subtle transition-colors hover:bg-surface-4 hover:text-text",
        className,
      )}
    >
      {copied ? <CheckIcon className="size-4 text-success" /> : <CopyIcon className="size-4" />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}

/* ---------- Window chrome ---------- */

export function WindowFrame({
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
    <div className={cx("overflow-hidden rounded-lg border border-border bg-surface-2", className)}>
      <div className="flex h-10 items-center gap-3 border-b border-border-subtle px-3.5">
        <div className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full bg-white/15" />
          ))}
        </div>
        {title && <div className="flex-1 truncate text-[13px] text-text-subtle">{title}</div>}
        {actions && <div className="ml-auto flex items-center gap-1">{actions}</div>}
      </div>
      {children}
    </div>
  );
}

export function TerminalWindow({ command, output }: { command: string; output: string[] }) {
  return (
    <WindowFrame title="Terminal" actions={<CopyButton value={command} />}>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.7]">
        <span className="text-text-subtle">$ </span>
        <span className="text-text">{command}</span>
        {output.map((line, i) => (
          <span key={i} className="block text-text-muted">
            {line}
          </span>
        ))}
      </pre>
    </WindowFrame>
  );
}

/* ---------- Feature (bento) card ---------- */

export function FeatureCard({
  mockup,
  icon,
  title,
  description,
  href,
  className,
}: {
  mockup: ReactNode;
  icon: ReactNode;
  title: string;
  description: string;
  href?: string;
  className?: string;
}) {
  return (
    <article
      className={cx(
        "group relative flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface-1 transition-colors hover:border-border",
        className,
      )}
    >
      {/* top-edge sheen */}
      <span
        aria-hidden
        className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.25),transparent)]"
      />
      <div className="fade-bottom relative h-64 overflow-hidden p-8 transition-transform duration-200 group-hover:-translate-y-1">
        {mockup}
      </div>
      <div className="flex flex-col gap-2 p-8 pt-0">
        <span className="text-text-muted [&>svg]:size-5">{icon}</span>
        <h3 className="mt-2 text-xl font-medium tracking-[-0.01em] text-text">{title}</h3>
        <p className="max-w-[46ch] text-sm leading-6 text-text-muted">{description}</p>
        {href && (
          <div className="mt-2">
            <LearnMore href={href} />
          </div>
        )}
      </div>
    </article>
  );
}

/* ---------- Section heading ---------- */

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <header className={cx("flex flex-col gap-4", align === "center" && "items-center text-center")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-gradient max-w-[18ch] text-4xl font-semibold tracking-[-0.03em] text-balance md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-[60ch] text-base text-text-muted md:text-lg">{description}</p>
      )}
    </header>
  );
}

/* ---------- Stats ---------- */

export function StatTable({ rows }: { rows: Array<{ label: string; value: string }> }) {
  return (
    <dl className="grid grid-cols-[auto_auto] gap-x-6 gap-y-3 font-mono text-sm">
      {rows.map((r) => (
        <div key={r.label} className="contents">
          <dt className="text-right text-text-subtle">{r.label}</dt>
          <dd className="text-text">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- Example: editorial split hero ---------- */

export function HeroExample() {
  return (
    <section className="relative overflow-hidden">
      {/* single light beam — the page's one ambient effect */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-1/4 top-1/2 h-40 w-[150%] -rotate-12 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.05),transparent)] blur-3xl"
      />
      <div className="mx-auto grid min-h-[80vh] max-w-[1200px] items-center gap-12 px-5 py-24 md:px-6 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <AnnouncementPill href="/changelog" label="New">
            CLI 2.0 is out
          </AnnouncementPill>
          <h1 className="text-display text-gradient">Deploys you never think about</h1>
          <p className="max-w-[52ch] text-lg text-text-muted">
            Push to main and ship to every region in under a minute. Preview every pull request
            automatically.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button arrow>Get started</Button>
            <Button variant="ghost">Read the docs</Button>
          </div>
        </div>
        <TerminalWindow
          command="npx yourtool deploy"
          output={["✓ Built in 4.2s", "✓ Uploaded 38 files", "✓ Live at https://app.example.dev"]}
        />
      </div>
    </section>
  );
}
