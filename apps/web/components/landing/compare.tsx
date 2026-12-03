"use client";

import { useState, type CSSProperties } from "react";
import { MoveHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const invoices = [
  { id: "INV-0012", date: "Dec 1", amount: "$240.00", status: "Due", tone: "info" },
  { id: "INV-0011", date: "Nov 1", amount: "$240.00", status: "Paid", tone: "success" },
  { id: "INV-0010", date: "Oct 1", amount: "$240.00", status: "Failed", tone: "danger" },
  { id: "INV-0009", date: "Sep 1", amount: "$192.00", status: "Paid", tone: "success" },
] as const;

const findings = [
  "Gradient used as decoration",
  "Emoji instead of icons",
  "Numbers nobody can verify",
  "Every card looks the same",
];

function Pin({ n, className }: { n: number; className: string }) {
  return (
    <span
      className={cn(
        "absolute flex size-6 items-center justify-center rounded-full bg-[#b93a10] font-mono text-xs font-medium text-white",
        className,
      )}
    >
      {n}
    </span>
  );
}

/** Deliberately generic: the exhibit the product exists to prevent. */
function Generic() {
  return (
    <div className="relative flex h-full flex-col items-center bg-[#f6f5ff] px-4 pt-10 text-center text-slate-900 md:px-12 md:pt-12">
      <p className="relative bg-linear-to-r from-indigo-600 to-pink-500 bg-clip-text text-3xl font-extrabold text-transparent md:text-5xl">
        Unlock Seamless Billing
        <Pin n={1} className="-top-6 right-0 md:top-3 md:-right-10" />
      </p>
      <p className="mt-3 max-w-md text-sm text-slate-500">
        Supercharge your workflow with our revolutionary all-in-one billing solution.
      </p>
      <div className="mt-5 rounded-2xl bg-linear-to-r from-indigo-600 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg">
        Get Started Now ✨
      </div>
      <div className="relative mt-7 flex gap-6 text-sm md:gap-16">
        <Pin n={3} className="-top-4 -right-1 md:top-3 md:-right-10" />
        {[
          ["10k+", "Happy Users"],
          ["99.9%", "Satisfaction"],
          ["24/7", "Support"],
        ].map(([value, label]) => (
          <div key={label}>
            <p className="text-2xl font-extrabold text-indigo-600">{value}</p>
            <p className="text-xs text-slate-500">{label}</p>
          </div>
        ))}
      </div>
      <div className="relative mt-7 grid w-full grid-cols-3 gap-3 md:gap-6">
        {[
          ["🚀", "Lightning Fast"],
          ["🔒", "Super Secure"],
          ["⚡", "Easy to Use"],
        ].map(([emoji, title], i) => (
          <div key={title} className="relative rounded-2xl bg-white p-3 shadow-lg md:p-6">
            {i === 2 && <Pin n={2} className="top-4 right-1 md:top-7 md:right-6" />}
            {i === 2 && <Pin n={4} className="-right-2 -bottom-3 md:-top-3 md:bottom-auto" />}
            <p className="text-2xl">{emoji}</p>
            <p className="mt-2 text-xs font-bold md:text-base">{title}</p>
            <p className="mt-1 text-xs text-slate-500 max-md:hidden">
              Experience the power of next-generation billing technology.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Designed() {
  return (
    <div className="flex h-full bg-surface-1 text-left">
      <div className="hidden w-52 shrink-0 flex-col gap-1 border-r border-line-subtle p-4 text-sm md:flex">
        <p className="px-3 pb-4 font-medium text-fg">Northwind</p>
        {["Overview", "Usage", "Billing", "Members"].map((item) => (
          <p
            key={item}
            className={cn(
              "rounded-md px-3 py-2",
              item === "Billing" ? "bg-surface-4 text-fg" : "text-fg-muted",
            )}
          >
            {item}
          </p>
        ))}
      </div>
      <div className="relative min-w-0 flex-1 p-5 md:p-10">
        {/* Redline: the edge every block on the page starts from. */}
        <span className="absolute inset-y-0 left-2 w-px bg-brand/70 md:left-7" />
        <span className="absolute bottom-4 left-0 hidden w-7 text-center font-mono text-xs text-brand md:block">
          28
        </span>

        <div className="flex items-center justify-between gap-4">
          <p className="font-display text-2xl font-semibold tracking-[-0.02em] text-fg-strong">
            Billing
          </p>
          <span className="inline-flex h-9 items-center rounded-full bg-fg-strong px-4 text-sm font-medium whitespace-nowrap text-canvas">
            Change plan
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line-subtle py-5 text-sm md:grid-cols-3">
          {[
            ["Plan", "Team"],
            ["Next invoice", "Jan 1, $240.00"],
            ["Seats", "8 of 10"],
          ].map(([label, value], i) => (
            <div
              key={label}
              className={cn(i === 1 && "max-md:text-right", i === 2 && "text-right max-md:hidden")}
            >
              <p className="text-[13px] text-fg-muted">{label}</p>
              <p className="mt-1 font-medium text-fg tabular-nums">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 text-sm">
          <p className="font-medium text-fg">Build minutes</p>
          <p className="font-mono text-[13px] text-fg-muted">6,120 / 10,000</p>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-4">
          <div className="h-full w-[61.2%] rounded-full bg-fg" />
        </div>

        <p className="mt-8 text-sm font-medium text-fg">Invoices</p>
        <div className="mt-2 text-sm">
          {invoices.map((row) => (
            <div
              key={row.id}
              className="grid h-12 grid-cols-[1fr_auto_64px] items-center gap-4 border-b border-line-subtle md:grid-cols-[1fr_1fr_auto_72px]"
            >
              <span className="font-mono text-[13px] text-fg">{row.id}</span>
              <span className="text-fg-muted max-md:hidden">{row.date}</span>
              <span className="text-fg-muted tabular-nums">{row.amount}</span>
              <Badge tone={row.tone} className="justify-self-end">
                {row.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Compare() {
  const [split, setSplit] = useState(58);

  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-line bg-surface-2">
        <div className="flex h-12 items-center justify-between gap-4 border-b border-line-subtle px-5 text-[13px]">
          <span className="font-medium text-fg">With SloplessUI</span>
          <span className="hidden truncate font-mono text-fg-muted md:block">
            &quot;Build a billing page for my SaaS&quot;
          </span>
          <span className="text-fg-muted">Without skills</span>
        </div>
        <div
          className="relative h-[520px] overflow-hidden select-none md:h-[560px]"
          style={{ "--split": `${split}%` } as CSSProperties}
        >
          <div aria-hidden className="absolute inset-0">
            <Designed />
          </div>
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ clipPath: "inset(0 0 0 var(--split))" }}
          >
            <Generic />
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Compare the page with and without SloplessUI"
            aria-valuetext={`${split}% with SloplessUI`}
            className="compare-range peer absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-(--split) w-0.5 -translate-x-1/2 bg-brand"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-(--split) flex size-11 -translate-1/2 items-center justify-center rounded-full border-2 border-brand bg-canvas text-fg outline-offset-2 outline-brand peer-focus-visible:outline-2"
          >
            <MoveHorizontal strokeWidth={1.5} className="size-5" />
          </div>
        </div>
      </div>
      <figcaption className="mt-5 grid gap-x-8 gap-y-3 text-sm text-fg-muted sm:grid-cols-2 lg:grid-cols-4">
        {findings.map((text, i) => (
          <span key={text} className="flex items-baseline gap-3">
            <span className="font-mono text-brand">{i + 1}</span>
            {text}
          </span>
        ))}
        <span className="text-[13px] sm:col-span-2 lg:col-span-4">
          Illustrative example, not a benchmark result.
        </span>
      </figcaption>
    </figure>
  );
}
