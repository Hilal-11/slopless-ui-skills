"use client"

// Pretty UI building blocks. Copy what you need; every value comes from the tokens.
import * as React from "react"
import Link from "next/link"
import { motion, MotionConfig } from "motion/react"
import { ArrowRight, Check, type LucideIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/* ---------- Status: a 6px dot in a neutral pill ---------- */

const DOT = {
  neutral: "bg-muted-foreground/60",
  info: "bg-sky-500",
  progress: "bg-violet-500",
  partial: "bg-teal-500",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
} as const

export function StatusPill({ tone = "neutral", children }: { tone?: keyof typeof DOT; children: React.ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border bg-background px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-foreground/85">
      <span className={cn("size-1.5 rounded-full", DOT[tone])} />
      {children}
    </span>
  )
}

/** Small tag for unreleased or fresh things: "Soon", "New", "Pro". */
export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-muted px-1.5 py-px text-[10px] font-medium text-muted-foreground">{children}</span>
}

/* ---------- Page frame ---------- */

/** Page heading with description and actions on the right. */
export function PageTitle({ title, description, children }: { title: string; description?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="grid gap-1">
        <h1 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{title}</h1>
        {description && <p className="text-[13px] text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  )
}

/* ---------- Headline numbers, split by hairlines ---------- */

export function StatStrip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section aria-label={label} className="grid grid-cols-2 border-b lg:grid-cols-4">
      {children}
    </section>
  )
}

export function StatTile({ label, value, note, tone, href }: { label: string; value: React.ReactNode; note: React.ReactNode; tone?: "danger" | "good"; href?: string }) {
  const cls =
    "grid min-w-0 content-start gap-0.5 border-b px-4 py-3 odd:border-r lg:border-r lg:border-b-0 lg:last:border-r-0 [&:nth-last-child(-n+2)]:border-b-0"
  const body = (
    <>
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className={cn("truncate text-lg font-semibold tracking-[-0.02em] tabular-nums sm:text-xl", tone === "danger" && "text-red-600 dark:text-red-400", tone === "good" && "text-emerald-700 dark:text-emerald-400")}>
        {value}
      </span>
      <span className="truncate text-xs text-muted-foreground">{note}</span>
    </>
  )
  return href ? (
    <Link href={href} className={cn(cls, "outline-none transition-colors hover:bg-muted/30 focus-visible:bg-muted/40")}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}

/* ---------- Empty state: what will appear, one next step ---------- */

export function EmptyState({ icon: Icon, title, body, action }: { icon: LucideIcon; title: string; body: React.ReactNode; action?: { label: string; href: string } }) {
  return (
    <div className="relative isolate overflow-hidden rounded-xl border bg-background px-6 py-14 text-center">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-muted/60 to-transparent" />
      <span className="mx-auto grid size-10 place-items-center rounded-lg border bg-background text-brand">
        <Icon className="size-5" />
      </span>
      <h2 className="mt-4 text-sm font-semibold">{title}</h2>
      <p className="mx-auto mt-1.5 max-w-sm text-[13px] leading-relaxed text-muted-foreground">{body}</p>
      {action && (
        <Link href={action.href} className={cn(buttonVariants(), "mt-5")}>
          {action.label}
        </Link>
      )}
    </div>
  )
}

/* ---------- Selectable option (theme, font, plan) ---------- */

export function OptionTile({ selected, onSelect, label, children }: { selected: boolean; onSelect: () => void; label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "relative grid gap-2 rounded-xl border bg-card p-2 text-left text-[13px] font-medium outline-none transition-shadow focus-visible:ring-3 focus-visible:ring-ring/50",
        selected ? "ring-2 ring-brand" : "hover:bg-muted/30"
      )}
    >
      {children}
      <span>{label}</span>
      {selected && (
        <span className="absolute top-2 right-2 grid size-4 place-items-center rounded-full bg-brand text-white">
          <Check className="size-3" strokeWidth={3} />
        </span>
      )}
    </button>
  )
}

/* ---------- Landing: "New" pill and hero entrance ---------- */

export function NewPill({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 rounded-full border bg-background py-1 pr-1 pl-1 text-[13px] font-medium shadow-xs transition-colors hover:bg-muted/40">
      <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] text-white">New</span>
      {children}
      <span className="grid size-5 place-items-center overflow-hidden rounded-full bg-muted">
        <span className="flex w-10 -translate-x-[10px] transition-transform duration-300 group-hover:translate-x-[10px]">
          <ArrowRight className="mx-[3px] size-3.5" />
          <ArrowRight className="mx-[3px] size-3.5" />
        </span>
      </span>
    </Link>
  )
}

const ease = [0.2, 0, 0, 1] as const
const rise = {
  hidden: { opacity: 0, y: 12, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease } },
}

/** Wrap hero children; each direct child rises in, 80ms apart. */
export function Rise({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className={className}>
        {React.Children.map(children, (child) => (
          <motion.div variants={rise}>{child}</motion.div>
        ))}
      </motion.div>
    </MotionConfig>
  )
}
