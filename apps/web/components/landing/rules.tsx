"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { ChevronDown, FileText, Gauge, LoaderCircle, Lock, Send, ShieldCheck } from "lucide-react";
import { Diff } from "@/components/ui/code";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Before and after screens. "Before" is drawn the way agents tend to write    */
/* it by default; "after" follows the rule. Both sit on the same light page,   */
/* so the only difference is the pattern.                                      */
/* -------------------------------------------------------------------------- */

const slopGradient = "linear-gradient(90deg, #7c3aed, #db2777)";

function GradientsBefore() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden text-center">
      <div aria-hidden className="absolute -top-16 left-1/2 size-56 -translate-x-1/2 rounded-full bg-fuchsia-400/40 blur-3xl" />
      <p className="relative rounded-full bg-violet-100 px-2.5 py-0.5 text-[10px] font-semibold text-violet-700">✨ AI-powered</p>
      <p className="relative mt-3 bg-clip-text text-[23px] leading-[1.05] font-extrabold text-transparent" style={{ backgroundImage: slopGradient }}>
        Supercharge your workflow
      </p>
      <p className="relative mt-2 max-w-[24ch] text-[11px] text-neutral-500">The next-generation platform for modern teams.</p>
      <span className="relative mt-4 rounded-full px-4 py-2 text-[11px] font-bold text-white shadow-[0_8px_24px_-4px_#a855f7]" style={{ backgroundImage: slopGradient }}>
        Get Started Free
      </span>
    </div>
  );
}

function GradientsAfter() {
  return (
    <div className="flex h-full flex-col justify-center">
      <p className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500">
        <span className="size-1.5 rounded-full bg-[#ff5a1f]" />
        INVOICING
      </p>
      <p className="mt-3 max-w-[14ch] text-[26px] leading-[1.05] font-semibold tracking-[-0.03em] text-neutral-950">
        Send an invoice in one click.
      </p>
      <p className="mt-2 max-w-[30ch] text-[11px] leading-4 text-neutral-500">Paid on time, without reminders you write yourself.</p>
      <div className="mt-4 flex items-center gap-3">
        <span className="rounded-md bg-neutral-950 px-3 py-1.5 text-[11px] font-medium text-white">Create invoice</span>
        <span className="text-[11px] font-medium text-neutral-600">See pricing</span>
      </div>
    </div>
  );
}

function ColorsBefore() {
  const cards = [
    ["Revenue", "$48.2k", "bg-orange-100 text-orange-700"],
    ["Users", "1,284", "bg-emerald-100 text-emerald-700"],
    ["Churn", "3.4%", "bg-violet-100 text-violet-700"],
    ["NPS", "62", "bg-cyan-100 text-cyan-700"],
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <div className="grid grid-cols-2 gap-2">
        {cards.map(([label, value, tone]) => (
          <div key={label} className={cn("rounded-xl p-2.5", tone)}>
            <p className="text-[10px] font-semibold opacity-80">{label}</p>
            <p className="text-[16px] font-bold">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-1.5">
        <span className="rounded-lg bg-emerald-500 px-2.5 py-1 text-[10px] font-bold text-white">Save</span>
        <span className="rounded-lg bg-orange-500 px-2.5 py-1 text-[10px] font-bold text-white">Edit</span>
        <span className="rounded-lg bg-violet-500 px-2.5 py-1 text-[10px] font-bold text-white">Share</span>
        <span className="rounded-lg bg-pink-500 px-2.5 py-1 text-[10px] font-bold text-white">Export</span>
      </div>
    </div>
  );
}

function ColorsAfter() {
  const cards = [
    ["Revenue", "$48.2k"],
    ["Users", "1,284"],
    ["Churn", "3.4%"],
    ["NPS", "62"],
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200">
        {cards.map(([label, value]) => (
          <div key={label} className="bg-white p-2.5">
            <p className="text-[10px] text-neutral-500">{label}</p>
            <p className="text-[16px] font-semibold tracking-[-0.02em] text-neutral-950 tabular-nums">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5">
        <span className="rounded-md bg-[#2563eb] px-2.5 py-1 text-[10px] font-medium text-white">Save</span>
        <span className="rounded-md border border-neutral-200 px-2.5 py-1 text-[10px] font-medium text-neutral-700">Edit</span>
        <span className="rounded-md border border-neutral-200 px-2.5 py-1 text-[10px] font-medium text-neutral-700">Share</span>
        <span className="ml-auto rounded-[4px] bg-emerald-50 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700">Synced</span>
      </div>
    </div>
  );
}

function CardsBefore() {
  return (
    <div className="flex h-full items-center">
      <div className="w-full rounded-3xl bg-white p-3 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.25)] ring-2 ring-violet-200">
        <p className="text-[12px] font-bold text-neutral-900">Team members</p>
        <div className="mt-2 grid gap-2">
          {["Ana Ruiz", "Sam Lee"].map((name) => (
            <div key={name} className="rounded-2xl bg-white p-2 shadow-[0_6px_20px_-4px_rgba(0,0,0,0.2)]">
              <div className="flex items-center gap-2 rounded-xl bg-neutral-50 p-1.5 shadow-inner">
                <span className="size-5 rounded-full bg-gradient-to-br from-violet-400 to-pink-400" />
                <span className="text-[10px] font-semibold text-neutral-800">{name}</span>
                <span className="ml-auto rounded-full bg-white px-1.5 text-[9px] shadow">Admin</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CardsAfter() {
  return (
    <div className="flex h-full items-center">
      <div className="w-full rounded-lg border border-neutral-200 bg-white">
        <p className="border-b border-neutral-200 px-3 py-2 text-[12px] font-semibold text-neutral-950">Team members</p>
        {["Ana Ruiz", "Sam Lee", "Priya Shah"].map((name, i) => (
          <div key={name} className="flex items-center gap-2 border-b border-neutral-100 px-3 py-2 last:border-0">
            <span className="flex size-5 items-center justify-center rounded-full bg-neutral-100 text-[8px] font-semibold text-neutral-600">
              {name.split(" ").map((part) => part[0]).join("")}
            </span>
            <span className="text-[10px] font-medium text-neutral-800">{name}</span>
            <span className="ml-auto text-[10px] text-neutral-500">{i === 0 ? "Admin" : "Member"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A small measurement label between two blocks. */
function Gap({ size, good }: { size: number; good: boolean }) {
  return (
    <div className="relative flex items-center" style={{ height: size }}>
      <span className={cn("absolute inset-y-0 left-0 w-px", good ? "bg-emerald-500" : "bg-red-500")} />
      <span className={cn("absolute top-1/2 right-0 -translate-y-1/2 font-mono text-[9px] leading-none", good ? "text-emerald-600" : "text-red-600")}>
        {size}px
      </span>
    </div>
  );
}

function SpacingStack({ gaps, good }: { gaps: number[]; good: boolean }) {
  const blocks = [
    <p key="t" className="text-[14px] font-semibold text-neutral-950">Notifications</p>,
    <p key="d" className="text-[11px] text-neutral-500">Choose what you hear about.</p>,
    <div key="r" className="h-7 rounded-md border border-neutral-200 bg-white" />,
    <div key="r2" className="h-7 rounded-md border border-neutral-200 bg-white" />,
    <span key="b" className="self-start rounded-md bg-neutral-950 px-2.5 py-1 text-[10px] font-medium text-white">Save</span>,
  ];
  return (
    <div className="flex h-full flex-col justify-center pl-1">
      {blocks.map((block, i) => (
        <div key={i} className="flex flex-col">
          {block}
          {i < gaps.length ? <Gap size={gaps[i]} good={good} /> : null}
        </div>
      ))}
    </div>
  );
}

function TypeBefore() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-1.5 text-center">
      <p className="text-[13px] font-bold tracking-widest text-neutral-900 uppercase">Our Features</p>
      <p className="text-[15px] font-bold text-neutral-900">Fast, Secure And Reliable</p>
      <p className="text-[13px] font-bold text-neutral-800">Everything You Need To Grow Your Business In One Place.</p>
      <p className="text-[13px] font-bold text-neutral-700">Built For Teams Of All Sizes.</p>
    </div>
  );
}

function TypeAfter() {
  return (
    <div className="flex h-full flex-col justify-center">
      <p className="font-mono text-[9px] tracking-[0.08em] text-neutral-500 uppercase">Security</p>
      <p className="mt-2 text-[22px] leading-[1.1] font-semibold tracking-[-0.03em] text-neutral-950">Keys never leave your server.</p>
      <p className="mt-2 max-w-[34ch] text-[11px] leading-[1.6] text-neutral-500">
        Requests are signed on your side. We only ever see the signature, not the key behind it.
      </p>
      <p className="mt-3 text-[10px] text-neutral-400">Updated 2 days ago</p>
    </div>
  );
}

function StatesBefore() {
  return (
    <div className="grid h-full grid-cols-2 content-center gap-x-3 gap-y-4">
      {["Default", "Hover", "Focus", "Loading"].map((label) => (
        <div key={label}>
          <p className="mb-1.5 text-[9px] text-neutral-500">{label}</p>
          <span className="block rounded-lg bg-indigo-600 py-1.5 text-center text-[11px] font-semibold text-white">Save</span>
        </div>
      ))}
      <p className="col-span-2 text-center text-[10px] text-red-600">Every state looks the same.</p>
    </div>
  );
}

function StatesAfter() {
  return (
    <div className="grid h-full grid-cols-2 content-center gap-x-3 gap-y-4">
      <div>
        <p className="mb-1.5 text-[9px] text-neutral-500">Default</p>
        <span className="block rounded-md bg-neutral-950 py-1.5 text-center text-[11px] font-medium text-white">Save</span>
      </div>
      <div>
        <p className="mb-1.5 text-[9px] text-neutral-500">Hover</p>
        <span className="block rounded-md bg-neutral-800 py-1.5 text-center text-[11px] font-medium text-white">Save</span>
      </div>
      <div>
        <p className="mb-1.5 text-[9px] text-neutral-500">Focus</p>
        <span className="block rounded-md bg-neutral-950 py-1.5 text-center text-[11px] font-medium text-white ring-2 ring-[#2563eb] ring-offset-2">
          Save
        </span>
      </div>
      <div>
        <p className="mb-1.5 text-[9px] text-neutral-500">Loading</p>
        <span className="flex items-center justify-center gap-1.5 rounded-md bg-neutral-950 py-1.5 text-[11px] font-medium text-white/80">
          <LoaderCircle className="size-3 animate-spin" />
          Saving
        </span>
      </div>
      <p className="col-span-2 text-center text-[10px] text-emerald-600">Disabled and error states too.</p>
    </div>
  );
}

function EmojiBefore() {
  const rows = [
    ["🚀", "Blazing fast"],
    ["✨", "Magical experience"],
    ["🔒", "Super secure"],
    ["💯", "Totally reliable"],
  ];
  return (
    <ul className="flex h-full flex-col justify-center gap-2.5">
      {rows.map(([emoji, label]) => (
        <li key={label} className="flex items-center gap-2.5 text-[13px] font-semibold text-neutral-900">
          <span className="text-[18px]">{emoji}</span>
          {label}
        </li>
      ))}
    </ul>
  );
}

function EmojiAfter() {
  const rows = [
    [Gauge, "Pages load in under 100 ms"],
    [Lock, "Encrypted at rest and in transit"],
    [ShieldCheck, "Daily backups, kept for 30 days"],
    [FileText, "Audit log for every change"],
  ] as const;
  return (
    <ul className="flex h-full flex-col justify-center gap-2.5">
      {rows.map(([Icon, label]) => (
        <li key={label} className="flex items-center gap-2.5 text-[12px] text-neutral-800">
          <Icon strokeWidth={1.5} className="size-4 text-neutral-500" />
          {label}
        </li>
      ))}
    </ul>
  );
}

function CopyBefore() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <p className="text-[18px] leading-tight font-bold text-neutral-900">Unlock the power of seamless, next-generation email</p>
      <p className="mt-2 text-[11px] text-neutral-500">Revolutionize the way you communicate. Elevate your workflow today.</p>
      <span className="mt-3 rounded-full bg-indigo-600 px-3.5 py-1.5 text-[11px] font-bold text-white">Get Started Now 🚀</span>
      <p className="mt-2 text-[10px] text-neutral-400">Trusted by 10,000+ happy teams</p>
    </div>
  );
}

function CopyAfter() {
  return (
    <div className="flex h-full flex-col justify-center">
      <p className="text-[18px] leading-tight font-semibold tracking-[-0.02em] text-neutral-950">Send email with one API call.</p>
      <p className="mt-2 max-w-[32ch] text-[11px] leading-4 text-neutral-500">Templates, retries and bounce handling are built in.</p>
      <code className="mt-3 flex items-center gap-2 self-start rounded-md bg-neutral-950 px-2.5 py-1.5 font-mono text-[10px] text-neutral-200">
        <Send className="size-3 text-neutral-400" />
        mail.send({"{"} to, subject, html {"}"})
      </code>
    </div>
  );
}

/* --------------------------------- Data ---------------------------------- */

interface Pattern {
  id: string;
  title: string;
  note: string;
  rule: string;
  file: string;
  removed: string;
  added: string;
  before: () => ReactNode;
  after: () => ReactNode;
}

const patterns: Pattern[] = [
  {
    id: "gradients",
    title: "Purple gradients",
    note: "The default look of every AI landing page.",
    rule: "Use exactly one brand accent. Never decorate text or buttons with a gradient.",
    file: "hero.tsx",
    removed: `<h1 className="bg-gradient-to-r\n  from-purple-500 to-pink-500\n  bg-clip-text text-transparent">`,
    added: `<h1 className="type-display\n  text-foreground">`,
    before: GradientsBefore,
    after: GradientsAfter,
  },
  {
    id: "colors",
    title: "Random accent colors",
    note: "Orange here, green there, purple for the rest.",
    rule: "One accent for actions. Green, amber and red only mean status.",
    file: "stats.tsx",
    removed: `<Card className="bg-orange-100" />\n<Card className="bg-emerald-100" />\n<Button className="bg-pink-500">`,
    added: `<Card className="bg-surface" />\n<Card className="bg-surface" />\n<Button variant="primary">`,
    before: ColorsBefore,
    after: ColorsAfter,
  },
  {
    id: "cards",
    title: "Card soup",
    note: "Cards in cards, each with its own shadow.",
    rule: "Never nest a bordered card in a card. Group with dividers and space.",
    file: "team.tsx",
    removed: `<Card className="rounded-3xl shadow-xl">\n  <Card className="rounded-2xl shadow-lg">\n    <Card className="shadow-inner">`,
    added: `<section className="rounded-lg border">\n  <Row />\n  <Row />`,
    before: CardsBefore,
    after: CardsAfter,
  },
  {
    id: "spacing",
    title: "Random spacing",
    note: "13px here, 7px there. Nothing lines up.",
    rule: "Every margin, gap and padding comes from the 4px scale.",
    file: "settings.tsx",
    removed: `<section className="p-[18px] mt-7">\n  <div className="mb-[13px] px-3">`,
    added: `<section className="mt-8 p-6">\n  <div className="mb-3">`,
    before: () => <SpacingStack gaps={[13, 5, 22, 7]} good={false} />,
    after: () => <SpacingStack gaps={[4, 16, 8, 16]} good />,
  },
  {
    id: "type",
    title: "Flat typography",
    note: "Everything bold, everything centred, no hierarchy.",
    rule: "One display size, one body size, color for the rest. Two weights at most.",
    file: "features.tsx",
    removed: `<p className="font-bold text-center">\n<p className="font-bold text-center">`,
    added: `<h2 className="type-h2">\n<p className="text-muted">`,
    before: TypeBefore,
    after: TypeAfter,
  },
  {
    id: "states",
    title: "Missing states",
    note: "Buttons that never show hover, focus or loading.",
    rule: "Every control needs hover, focus-visible, loading, disabled and error states.",
    file: "save-button.tsx",
    removed: `<button onClick={save}\n  className="bg-indigo-600">\n  Save\n</button>`,
    added: `<Button onClick={save}\n  loading={pending}\n  disabled={!dirty}>\n  Save changes\n</Button>`,
    before: StatesBefore,
    after: StatesAfter,
  },
  {
    id: "emoji",
    title: "Emoji as icons",
    note: "Rockets and sparkles where meaning should be.",
    rule: "One outline icon set at 16 to 20px. Never use emoji as icons.",
    file: "features.tsx",
    removed: `<span className="text-4xl">🚀</span>\n<span>Blazing fast</span>`,
    added: `<Gauge size={16} strokeWidth={1.5} />\n<span>Pages load in under 100 ms</span>`,
    before: EmojiBefore,
    after: EmojiAfter,
  },
  {
    id: "copy",
    title: "Filler copy",
    note: "“Unlock the power of”, and numbers nobody checked.",
    rule: "Write short, concrete copy. Use real numbers or none at all.",
    file: "page.tsx",
    removed: `<p>Unlock the power of seamless,\n  next-generation email.</p>`,
    added: `<p>Send email with one API call.</p>`,
    before: CopyBefore,
    after: CopyAfter,
  },
];

/* -------------------------------- Section -------------------------------- */

const HOLD_MS = 6000;
const motionQuery = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = () => matchMedia(motionQuery).matches;
function subscribeReducedMotion(onChange: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function Screen({ label, good, children }: { label: string; good: boolean; children: ReactNode }) {
  return (
    <figure className="min-w-0">
      <figcaption className="mb-2.5 flex items-center gap-2 text-[13px] font-medium text-fg-muted">
        <span className={cn("size-1.5 rounded-full", good ? "bg-success" : "bg-danger")} />
        {label}
      </figcaption>
      <div aria-hidden className="h-[260px] overflow-hidden rounded-[10px] bg-[#fafaf9] p-5 font-sans select-none">
        {children}
      </div>
    </figure>
  );
}

export function Rules() {
  const [active, setActive] = useState(patterns[0].id);
  const [chosen, setChosen] = useState(false);
  const [inView, setInView] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const section = useRef<HTMLElement>(null);
  const reduced = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  // Walks through the patterns until the visitor picks one, then stays put.
  const autoplay = !chosen && !reduced;
  const next = () => {
    const index = patterns.findIndex((pattern) => pattern.id === active);
    setActive(patterns[(index + 1) % patterns.length].id);
  };

  return (
    <section ref={section} aria-labelledby="rules-title" className="container-page section-y">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="rules-title" className="type-h1 text-fg-strong lg:col-span-8">
          AI builds UI that works. <br className="hidden md:block" />
          <span className="text-fg-subtle">It also looks like every other AI app.</span>
        </h2>
        <p className="type-lead max-w-[46ch] text-fg-muted lg:col-span-4">
          Ask any agent for a page and you get the same purple gradient, the same stack of cards, the same “Unlock
          the power of”. These are patterns, not taste. So each one gets a rule your agent checks before it hands the
          screen back.
        </p>
      </div>

      <Tabs.Root
        value={active}
        onValueChange={(value: string) => {
          setActive(value);
          setChosen(true);
        }}
        orientation="vertical"
        className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12"
      >
        <Tabs.List className="flex flex-col lg:col-span-4" aria-label="Patterns in AI-made UI">
          {patterns.map((entry, index) => {
            const selected = entry.id === active;
            return (
              <Tabs.Tab
                key={entry.id}
                value={entry.id}
                className="group relative border-b border-line-subtle py-3.5 pl-5 text-left -outline-offset-2 first:border-t active:opacity-80"
              >
                <span aria-hidden className="absolute -inset-y-px left-0 w-0.5 overflow-hidden bg-line-subtle">
                  {selected ? (
                    <span
                      key={`${entry.id}-${autoplay}`}
                      onAnimationEnd={autoplay && inView ? next : undefined}
                      className="block h-full origin-top bg-brand"
                      style={
                        autoplay
                          ? {
                              animation: `rules-progress ${HOLD_MS}ms linear forwards`,
                              animationPlayState: inView ? "running" : "paused",
                            }
                          : undefined
                      }
                    />
                  ) : null}
                </span>
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-fg-subtle">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-[15px] font-medium tracking-[-0.01em] text-fg-muted transition-colors duration-200 group-hover:text-fg group-aria-selected:text-fg-strong">
                    {entry.title}
                  </span>
                </span>
                <span className="mt-1 block pl-8 text-[13px] leading-5 text-fg-subtle transition-colors group-aria-selected:text-fg-muted">
                  {entry.note}
                </span>
              </Tabs.Tab>
            );
          })}
        </Tabs.List>

        <div className="min-w-0 lg:col-span-8">
          {patterns.map((entry) => {
            const Before = entry.before;
            const After = entry.after;
            return (
              <Tabs.Panel key={entry.id} value={entry.id} className="rounded-xl -outline-offset-2">
                <div className="overflow-hidden rounded-xl border border-line bg-surface-1">
                  <div className="grid gap-5 p-5 sm:grid-cols-2 md:p-6">
                    <Screen label="AI default" good={false}>
                      <Before />
                    </Screen>
                    <Screen label="With the skill" good>
                      <After />
                    </Screen>
                  </div>
                  <div className="border-t border-line-subtle p-5 md:p-6">
                    <p className="type-eyebrow text-brand">Rule</p>
                    <p className="mt-2.5 max-w-[48ch] text-xl leading-snug font-semibold tracking-[-0.02em] text-fg-strong">
                      {entry.rule}
                    </p>
                    <button
                      type="button"
                      aria-expanded={showCode}
                      onClick={() => setShowCode((value) => !value)}
                      className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-fg-muted transition-colors hover:text-fg"
                    >
                      {showCode ? "Hide" : "Show"} the code change
                      <ChevronDown aria-hidden strokeWidth={1.5} className={cn("size-4 transition-transform", showCode && "rotate-180")} />
                    </button>
                  </div>
                  {showCode ? (
                    <div className="border-t border-line-subtle bg-surface-2">
                      <p className="px-5 pt-4 font-mono text-[12px] text-fg-subtle md:px-8">{entry.file}</p>
                      <Diff removed={entry.removed} added={entry.added} />
                    </div>
                  ) : null}
                </div>
              </Tabs.Panel>
            );
          })}
        </div>
      </Tabs.Root>
    </section>
  );
}
