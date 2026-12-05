"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { RotateCcw } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

/* Colours shared with the docs code blocks (see --syntax-* in globals.css). */
const cmd = { color: "var(--syntax-command)" };
const arg = { color: "var(--syntax-argument)" };
const flag = { color: "var(--syntax-flag)" };

type Line = { step: 0 | 1 | 2; pause?: number; node: ReactNode };

const Rail = ({ children }: { children?: ReactNode }) => (
  <span className="flex gap-3">
    <span className="text-fg-subtle">│</span>
    <span className="min-w-0">{children}</span>
  </span>
);
const Head = ({ mark = "◇", tone = "text-success", children }: { mark?: string; tone?: string; children: ReactNode }) => (
  <span className="flex gap-3">
    <span className={tone}>{mark}</span>
    <span className="font-medium text-fg">{children}</span>
  </span>
);
const Pair = ({ label, children }: { label: string; children: ReactNode }) => (
  <Rail>
    <span className="inline-block w-[7.5rem] text-fg-subtle">{label}</span>
    <span className="text-fg">{children}</span>
  </Rail>
);

/** One `init` run, line by line. `step` says which step on the left it belongs to. */
const session: Line[] = [
  {
    step: 0,
    pause: 500,
    node: (
      <span>
        <span className="text-fg-subtle">$ </span>
        <span style={cmd}>npx</span> <span style={arg}>sloplessui init</span>
      </span>
    ),
  },
  { step: 0, node: <span>&nbsp;</span> },
  { step: 0, node: <Head>Found your project</Head> },
  { step: 0, node: <Pair label="Framework">Next.js 16 · Tailwind CSS v4</Pair> },
  { step: 0, pause: 600, node: <Pair label="Agents">Claude Code, Cursor</Pair> },
  { step: 1, node: <Rail /> },
  { step: 1, node: <Head>Pick a style</Head> },
  {
    step: 1,
    node: (
      <Rail>
        <span className="text-brand">●</span> <span className="inline-block w-[7rem] text-fg">swiss-ui</span>
        <span className="text-fg-muted">Strict grid, bold type</span>
      </Rail>
    ),
  },
  {
    step: 1,
    node: (
      <Rail>
        <span className="text-fg-subtle">○</span> <span className="inline-block w-[7rem] text-fg-muted">devtool-noir</span>
        <span className="text-fg-subtle">Near-black, hairlines</span>
      </Rail>
    ),
  },
  {
    step: 1,
    pause: 500,
    node: (
      <Rail>
        <span className="text-fg-subtle">○</span> <span className="inline-block w-[7rem] text-fg-muted">editorial-ui</span>
        <span className="text-fg-subtle">Big serif headlines</span>
      </Rail>
    ),
  },
  { step: 1, node: <Rail /> },
  { step: 1, node: <Head>Your brand</Head> },
  {
    step: 1,
    node: (
      <Pair label="Accent">
        <span className="mr-2 inline-block size-2.5 rounded-[3px] bg-[#e30613] align-middle" />
        <span style={arg}>#e30613</span>
      </Pair>
    ),
  },
  { step: 1, pause: 600, node: <Pair label="Display font">Inter Tight</Pair> },
  { step: 2, node: <Rail /> },
  { step: 2, node: <Head mark="◆" tone="text-brand">Wrote 4 files</Head> },
  ...["slopless.config.json", "DESIGN.md", ".claude/skills/swiss-ui/SKILL.md", ".cursor/rules/swiss-ui.mdc"].map(
    (file): Line => ({
      step: 2,
      node: (
        <Rail>
          <span className="text-success">+</span> <span className="text-fg-muted">{file}</span>
        </Rail>
      ),
    }),
  ),
  { step: 2, node: <Rail /> },
  {
    step: 2,
    node: (
      <span className="flex gap-3">
        <span className="text-fg-subtle">└</span>
        <span className="text-fg">
          Done. Ask your agent for a screen<span className="text-fg-subtle">, e.g. </span>
          <span style={flag}>“build the pricing page”</span>
        </span>
      </span>
    ),
  },
];

/* ------------------------------ File views ------------------------------- */

const config = `{
  "brand": { "name": "Northwind" },
  "density": "comfortable",
  "tokens": {
    "color": { "accent": "#e30613" },
    "font": { "display": "Inter Tight", "sans": "Inter" },
    "radius": { "md": 0, "xl": 0 }
  },
  "targets": ["claude-code", "cursor"],
  "skills": ["swiss-ui"]
}`;

/** Keys, strings, numbers and punctuation, in the docs' colours. */
function Json({ code }: { code: string }) {
  return code.split("\n").map((line, i) => (
    <span key={i} className="block min-h-[1.75em]">
      {line.split(/("(?:[^"\\]|\\.)*"\s*:?|\b\d+\b)/).map((part, j) => {
        if (/^".*":\s*$/.test(part.trim()) && part.includes(":"))
          return (
            <span key={j} style={flag}>
              {part}
            </span>
          );
        if (part.startsWith('"'))
          return (
            <span key={j} style={arg}>
              {part}
            </span>
          );
        if (/^\d+$/.test(part))
          return (
            <span key={j} style={cmd}>
              {part}
            </span>
          );
        return (
          <span key={j} className="text-fg-subtle">
            {part}
          </span>
        );
      })}
    </span>
  ));
}

const brief = [
  ["h", "# Design brief"],
  ["", ""],
  ["k", "Product: invoicing for small studios."],
  ["k", "Feel: precise, editorial, confident."],
  ["", ""],
  ["l", "- Style: swiss-ui"],
  ["l", "- Accent: #e30613"],
  ["l", "- Display font: Inter Tight"],
  ["l", "- Corners: square"],
  ["l", "- Signature: a visible 12-column grid"],
] as const;

function Markdown() {
  return brief.map(([kind, text], i) => {
    if (kind === "h")
      return (
        <span key={i} className="block min-h-[1.75em] font-semibold" style={cmd}>
          {text}
        </span>
      );
    if (kind === "l") {
      const [label, value] = text.slice(2).split(": ");
      return (
        <span key={i} className="block min-h-[1.75em]">
          <span className="text-fg-subtle">- </span>
          <span style={flag}>{label}:</span> <span className="text-fg">{value}</span>
        </span>
      );
    }
    return (
      <span key={i} className="block min-h-[1.75em] text-fg-muted">
        {text}
      </span>
    );
  });
}

/* -------------------------------- Section -------------------------------- */

const steps = [
  ["Install", "Run one command. It finds your framework and the agents you use."],
  ["Set the direction", "Pick a style skill, then your accent and fonts. That becomes your design profile."],
  ["Build as usual", "Prompt your agent the way you do today. It loads the skill on its own and checks its work."],
] as const;

const motionQuery = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = () => matchMedia(motionQuery).matches;
function subscribeReducedMotion(onChange: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const tabClass =
  "relative inline-flex h-11 items-center px-2 font-mono text-[12px] text-fg-subtle -outline-offset-2 transition-colors hover:text-fg after:absolute after:inset-x-2 after:bottom-0 after:h-px after:bg-fg-strong after:opacity-0 aria-selected:text-fg aria-selected:after:opacity-100";

export function SetupTerminal() {
  const root = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [shown, setShown] = useState(0);
  const reduced = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);
  const visible = reduced ? session.length : shown;

  // Start the first time the terminal scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setStarted(true);
    }, { threshold: 0.4 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || reduced || shown >= session.length) return;
    const delay = shown === 0 ? 300 : 110 + (session[shown - 1].pause ?? 0);
    const timer = setTimeout(() => setShown((value) => value + 1), delay);
    return () => clearTimeout(timer);
  }, [started, reduced, shown]);

  const done = visible >= session.length;
  const activeStep = visible === 0 ? -1 : done ? 2 : session[visible - 1].step;

  return (
    <div ref={root} className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="type-h2 text-fg-strong">Set up once, then forget about it</h2>
        <p className="mt-4 max-w-[44ch] text-[15px] leading-6 text-fg-muted">
          Three steps, about a minute. After that you never mention the design again.
        </p>
        <ol className="mt-10 grid gap-2">
          {steps.map(([title, text], i) => {
            const active = i === activeStep;
            const past = i < activeStep;
            return (
              <li
                key={title}
                className={cn(
                  "relative grid grid-cols-[2rem_1fr] rounded-lg py-4 pr-4 pl-4 transition-colors duration-500",
                  active ? "bg-surface-2" : "bg-transparent",
                )}
              >
                <span
                  className={cn(
                    "flex size-6 items-center justify-center rounded-full border font-mono text-[11px] transition-colors duration-500",
                    active ? "border-brand bg-brand text-black" : past ? "border-line-strong text-fg" : "border-line text-fg-subtle",
                  )}
                >
                  {i + 1}
                </span>
                <div className="pl-2">
                  <h3 className={cn("text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-500", active || past ? "text-fg-strong" : "text-fg-muted")}>
                    {title}
                  </h3>
                  <p className="mt-1 max-w-[46ch] text-sm leading-[1.6] text-fg-muted">{text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <Tabs.Root defaultValue="terminal" className="min-w-0 self-center overflow-hidden rounded-xl border border-line bg-canvas shadow-float">
        <div className="flex items-center gap-3 border-b border-line-subtle pr-1.5 pl-4">
          <span aria-hidden className="flex gap-1.5">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-2.5 rounded-full bg-line-strong" />
            ))}
          </span>
          <Tabs.List aria-label="Terminal and generated files" className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none]">
            <Tabs.Tab value="terminal" className={tabClass}>
              terminal
            </Tabs.Tab>
            <Tabs.Tab value="config" className={tabClass}>
              slopless.config.json
            </Tabs.Tab>
            <Tabs.Tab value="design" className={tabClass}>
              DESIGN.md
            </Tabs.Tab>
          </Tabs.List>
          <span className="ml-auto flex shrink-0 items-center">
            <span className="mr-1 hidden rounded-[5px] bg-surface-3 px-1.5 py-px text-[10px] font-medium text-fg-muted sm:inline">Preview</span>
            <CopyButton value="npx sloplessui init" />
          </span>
        </div>

        <Tabs.Panel value="terminal" className="relative -outline-offset-2">
          <div
            tabIndex={0}
            aria-label="Example output of sloplessui init"
            className="h-[540px] overflow-x-auto overflow-y-hidden p-5 font-mono text-[12.5px] leading-[1.6] whitespace-nowrap text-fg-muted -outline-offset-2 md:p-6"
          >
            {session.map((line, i) => (
              <div
                key={i}
                className={cn(
                  "transition-[opacity,translate] duration-300",
                  i < visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                )}
              >
                {line.node}
              </div>
            ))}
            {done ? (
              <div className="mt-1">
                <span className="text-fg-subtle">$ </span>
                <span aria-hidden className="caret inline-block h-4 w-2 bg-fg align-text-bottom" />
              </div>
            ) : null}
          </div>
          {done && !reduced ? (
            <button
              type="button"
              onClick={() => setShown(0)}
              className="absolute right-3 bottom-3 inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 text-[12px] font-medium text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              <RotateCcw aria-hidden strokeWidth={1.5} className="size-3.5" />
              Replay
            </button>
          ) : null}
        </Tabs.Panel>
        <Tabs.Panel value="config" className="-outline-offset-2">
          <pre tabIndex={0} className="h-[540px] overflow-auto p-5 font-mono text-[12.5px] leading-[1.75] -outline-offset-2 md:p-6">
            <code>
              <Json code={config} />
            </code>
          </pre>
        </Tabs.Panel>
        <Tabs.Panel value="design" className="-outline-offset-2">
          <pre tabIndex={0} className="h-[540px] overflow-auto p-5 font-mono text-[12.5px] leading-[1.75] -outline-offset-2 md:p-6">
            <code>
              <Markdown />
            </code>
          </pre>
        </Tabs.Panel>
      </Tabs.Root>
    </div>
  );
}
