"use client";

import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Search } from "lucide-react";
import { logos } from "@/components/landing/logos";
import { getStyle, styles } from "@/lib/styles/catalog";
import { cn } from "@/lib/utils";

/* ----------------------------- Shared timing ----------------------------- */

const motionQuery = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = () => matchMedia(motionQuery).matches;
function subscribeReducedMotion(onChange: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** True while the section is on screen and the visitor has not asked for less motion. */
const LiveContext = createContext(false);

/** Steps through 0..length-1 every `ms`, but only while the section is live. */
function useCycle(length: number, ms: number) {
  const live = useContext(LiveContext);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!live) return;
    const timer = setInterval(() => setStep((value) => (value + 1) % length), ms);
    return () => clearInterval(timer);
  }, [live, length, ms]);
  return step;
}

/* --------------------------------- Frame --------------------------------- */

function Card({
  href,
  title,
  description,
  children,
}: {
  href: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="reveal group flex flex-col overflow-hidden rounded-2xl border border-line-subtle bg-surface-1 outline-offset-4 transition-colors duration-200 hover:border-line hover:bg-surface-2"
    >
      <div aria-hidden className="flex h-64 items-center justify-center px-6 pt-8 pb-2 select-none">
        {children}
      </div>
      <div className="p-6 pt-4 md:px-7 md:pb-7">
        <h3 className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-fg-strong">
          {title}
          <ArrowUpRight
            aria-hidden
            strokeWidth={1.5}
            className="size-4 -translate-x-1 text-fg-muted opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-0 group-hover:opacity-100"
          />
        </h3>
        <p className="mt-1.5 max-w-[40ch] text-sm leading-[1.6] text-fg-muted">{description}</p>
      </div>
    </Link>
  );
}

/** The small window every mockup sits in. */
function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("w-full max-w-[300px] rounded-[14px] border border-line bg-canvas shadow-float", className)}>
      {children}
    </div>
  );
}

/* -------------------------------- Mockups -------------------------------- */

const installLines = [
  "Found Next.js and Tailwind CSS",
  "Found Claude Code and Cursor",
  "Wrote .claude/skills/swiss-ui",
  "Wrote .cursor/rules/swiss-ui.mdc",
];

function InstallMock() {
  // 0: command only, 1-4: one more line each, 5-6: hold before starting again.
  const step = useCycle(7, 800);
  return (
    <Panel className="overflow-hidden">
      <div className="flex h-8 items-center gap-1.5 border-b border-line-subtle px-3">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-2 rounded-full bg-line-strong" />
        ))}
        <span className="ml-auto rounded-[5px] bg-surface-3 px-1.5 py-px text-[10px] font-medium text-fg-muted">CLI preview</span>
      </div>
      <div className="grid gap-1.5 p-3.5 font-mono text-[11.5px] leading-4">
        <p className="text-fg">
          <span className="text-fg-subtle">$ </span>
          <span style={{ color: "var(--syntax-command)" }}>npx</span>{" "}
          <span style={{ color: "var(--syntax-argument)" }}>sloplessui add swiss-ui</span>
          <span className={cn("ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-fg", step === 0 ? "animate-pulse" : "opacity-0")} />
        </p>
        {installLines.map((line, i) => (
          <p
            key={line}
            className={cn(
              "flex items-center gap-2 text-fg-muted transition-[opacity,translate] duration-300",
              step > i ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
            )}
          >
            <Check strokeWidth={2.5} className="size-3 shrink-0 text-success" />
            {line}
          </p>
        ))}
      </div>
    </Panel>
  );
}

const agentFiles: Record<string, string> = {
  "Claude Code": ".claude/skills/swiss-ui/SKILL.md",
  Cursor: ".cursor/rules/swiss-ui.mdc",
  "GitHub Copilot": ".github/instructions/swiss-ui.instructions.md",
  Codex: "AGENTS.md",
  Windsurf: ".windsurf/rules/swiss-ui.md",
  "Gemini CLI": "GEMINI.md",
  Cline: ".clinerules/swiss-ui.md",
};
const agents = logos.filter((logo) => logo.name in agentFiles);

function AgentsMock() {
  const index = useCycle(agents.length, 1800);
  const agent = agents[index];
  return (
    <Panel className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-fg-subtle">Skill loaded in</p>
          <p className="truncate text-[13px] font-semibold text-fg-strong">{agent.name}</p>
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand">
          <span className="size-1.5 rounded-full bg-brand" />
          Active
        </span>
      </div>
      <p className="mt-3 truncate rounded-md bg-surface-2 px-2.5 py-1.5 font-mono text-[10.5px] text-fg-muted">
        {agentFiles[agent.name]}
      </p>
      <div className="mt-4 flex justify-between border-t border-line-subtle pt-3">
        {agents.map((logo, i) => (
          <span
            key={logo.name}
            className={cn(
              "flex size-7 items-center justify-center rounded-md transition-colors duration-300",
              i === index ? "bg-surface-3 text-fg-strong inset-ring inset-ring-line" : "text-fg-subtle",
            )}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
              <path d={logo.path} />
            </svg>
          </span>
        ))}
      </div>
    </Panel>
  );
}

const accents = [
  { name: "Ember", hex: "#ff7a4d" },
  { name: "Moss", hex: "#22c55e" },
  { name: "Ocean", hex: "#3b82f6" },
  { name: "Gold", hex: "#eab308" },
];

function ProfileMock() {
  const accent = accents[useCycle(accents.length, 2400)];
  return (
    <Panel className="p-4">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] text-fg-muted">slopless.config.json</p>
        <span className="text-[10px] text-fg-subtle">Your values</span>
      </div>
      <dl className="mt-3 grid gap-2 text-[12px]">
        <div className="flex items-center justify-between">
          <dt className="text-fg-muted">Accent</dt>
          <dd className="flex items-center gap-2 font-mono text-fg">
            <span className="size-3.5 rounded-[4px] transition-colors duration-500" style={{ background: accent.hex }} />
            {accent.hex}
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-fg-muted">Display font</dt>
          <dd className="text-fg">Geist</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-fg-muted">Radius</dt>
          <dd className="font-mono text-fg">10px</dd>
        </div>
      </dl>
      <div className="mt-4 flex items-center gap-2.5 border-t border-line-subtle pt-3.5">
        <span
          className="rounded-[7px] px-2.5 py-1.5 text-[11px] font-semibold text-black transition-colors duration-500"
          style={{ background: accent.hex }}
        >
          Save changes
        </span>
        <span className="relative h-4 w-7 rounded-full transition-colors duration-500" style={{ background: accent.hex }}>
          <span className="absolute top-0.5 right-0.5 size-3 rounded-full bg-white" />
        </span>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-surface-3">
          <span className="block h-full w-2/3 rounded-full transition-colors duration-500" style={{ background: accent.hex }} />
        </span>
      </div>
    </Panel>
  );
}

const checks = [
  "Contrast 4.5:1 or more",
  "Focus ring on every control",
  "Spacing on the 4px scale",
  "No emoji as icons",
  "Reduced motion respected",
];

function SelfCheckMock() {
  // 0-5: one more rule passes each step; 6-7: hold, then start again.
  const step = useCycle(8, 650);
  const passed = Math.min(step, checks.length);
  return (
    <Panel className="p-2">
      <div className="flex items-center justify-between px-2 pt-1.5 pb-2">
        <p className="text-[12px] font-semibold text-fg-strong">Self-check</p>
        <p className="text-[11px] text-fg-muted">
          {passed} of {checks.length} passed
        </p>
      </div>
      <ul className="grid gap-0.5">
        {checks.map((rule, i) => {
          const done = i < passed;
          return (
            <li
              key={rule}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[12px] transition-colors duration-300",
                i === passed ? "bg-surface-2 text-fg" : done ? "text-fg-muted" : "text-fg-subtle",
              )}
            >
              <span
                className={cn(
                  "flex size-3.5 shrink-0 items-center justify-center rounded-[4px] border transition-colors duration-300",
                  done ? "border-brand bg-brand text-black" : "border-line-strong",
                )}
              >
                <Check strokeWidth={3} className={cn("size-2.5 transition-opacity", done ? "opacity-100" : "opacity-0")} />
              </span>
              {rule}
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

const frameworks = [
  { name: "Next.js", file: "app/globals.css" },
  { name: "React", file: "src/index.css" },
  { name: "Vue", file: "src/assets/main.css" },
  { name: "Nuxt", file: "assets/css/main.css" },
  { name: "SvelteKit", file: "src/app.css" },
  { name: "Astro", file: "src/styles/global.css" },
  { name: "Angular", file: "src/styles.css" },
  { name: "HTML", file: "tokens.css" },
];

function FrameworksMock() {
  const index = useCycle(frameworks.length, 1600);
  const current = frameworks[index];
  return (
    <Panel className="p-4">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-fg-subtle">Detected</span>
        <span className="font-semibold text-fg-strong">{current.name}</span>
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 rounded-md bg-surface-2 px-2.5 py-1.5 font-mono text-[10.5px]">
        <span className="text-fg-subtle">tokens</span>
        <span className="truncate text-fg-muted">{current.file}</span>
      </div>
      <ul className="mt-3.5 flex flex-wrap gap-1.5">
        {frameworks.map((framework, i) => (
          <li
            key={framework.name}
            className={cn(
              "rounded-full border px-2 py-0.5 text-[11px] transition-colors duration-300",
              i === index ? "border-fg-strong bg-fg-strong text-canvas" : "border-line text-fg-muted",
            )}
          >
            {framework.name}
          </li>
        ))}
        <li className="rounded-full border border-dashed border-line px-2 py-0.5 text-[11px] text-fg-subtle">iOS, Android soon</li>
      </ul>
    </Panel>
  );
}

const searches = [
  { query: "dark", slugs: ["devtool-noir-ui", "dark-premium-ui", "midnight-gradient-ui"] },
  { query: "serif", slugs: ["editorial-ui", "luxury-ui", "newspaper-ui"] },
  { query: "glass", slugs: ["glassmorphism-ui", "liquid-glass-ui", "spatial-3d-ui"] },
];

function SearchMock() {
  const search = searches[useCycle(searches.length, 2800)];
  return (
    <Panel className="p-2">
      <div className="flex items-center gap-2 rounded-md border border-line bg-surface-1 px-2.5 py-1.5">
        <Search strokeWidth={1.5} className="size-3.5 text-fg-muted" />
        <span className="flex-1 text-[12px] text-fg">{search.query}</span>
        <kbd className="rounded-[4px] border border-line px-1 font-mono text-[10px] text-fg-subtle">/</kbd>
      </div>
      <ul key={search.query} className="mt-1.5 grid gap-0.5">
        {search.slugs.map((slug, i) => {
          const style = getStyle(slug);
          if (!style) return null;
          return (
            <li
              key={slug}
              className="flex animate-[bento-in_400ms_both] items-center gap-2.5 rounded-md px-2 py-1.5 even:bg-surface-1"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <span className="size-2.5 shrink-0 rounded-[3px] inset-ring inset-ring-line" style={{ background: style.tokens.accent }} />
              <span className="text-[12px] font-medium text-fg">{style.name}</span>
              <span className="ml-auto truncate text-[11px] text-fg-subtle">{style.style}</span>
            </li>
          );
        })}
      </ul>
      <p className="px-2 pt-1.5 pb-1 text-[10.5px] text-fg-subtle">
        3 of {styles.length} styles
      </p>
    </Panel>
  );
}

/* -------------------------------- Section -------------------------------- */

export function Bento() {
  const section = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const reduced = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} aria-labelledby="bento-title" className="container-page pb-20 lg:pb-36">
      <h2 id="bento-title" className="type-h1 max-w-4xl text-fg-strong">
        A design team’s judgment. <br className="hidden md:block" />
        <span className="text-fg-subtle">Packaged for your agent.</span>
      </h2>

      <LiveContext.Provider value={inView && !reduced}>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          <Card href="/docs/installation" title="One command" description="Finds your framework and agents, then writes the skill where each one reads it. Until the CLI ships, you copy one folder.">
            <InstallMock />
          </Card>
          <Card href="/docs/agents" title="Works with your agent" description="Claude Code, Cursor, Copilot, Codex, Windsurf, Gemini CLI and Cline. One skill, in each agent's own format.">
            <AgentsMock />
          </Card>
          <Card href="/docs/design-profile" title="Your brand, not ours" description="Set your accent, fonts and radius once. Every skill uses your values, so two products never look alike.">
            <ProfileMock />
          </Card>
          <Card href="/docs/how-it-works" title="Checked before you see it" description="Each skill ends with a self-check. Your agent runs it and fixes what fails before it hands the screen back.">
            <SelfCheckMock />
          </Card>
          <Card href="/docs/frameworks/react" title="Fits your framework" description="React, Next.js, Vue, SvelteKit, Astro, Angular and plain HTML. Tokens go where your framework expects them.">
            <FrameworksMock />
          </Card>
          <Card href="/skills" title={`${styles.length} styles to start from`} description="Search by mood, type or layout. Pick a look, install it, and your agent builds every screen in it.">
            <SearchMock />
          </Card>
        </div>
      </LiveContext.Provider>
    </section>
  );
}
