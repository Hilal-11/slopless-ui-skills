import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Window } from "@/components/ui/window";

const steps = [
  ["Install", "One command finds your framework and the agents you use."],
  ["Set the direction", "Pick a preset or answer a few questions. It becomes your design profile."],
  ["Build as usual", "Prompt your agent normally. It loads the right skills on its own."],
];

const files = [
  "slopless.config.json",
  "DESIGN.md",
  ".claude/skills/devtool-noir/SKILL.md",
  ".cursor/rules/slopless-devtool-noir.mdc",
];

export function Workflow() {
  return (
    <section className="container-page pb-20 lg:pb-36">
      <div className="grid gap-12 rounded-2xl bg-surface-1 p-6 md:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
        <div>
          <h2 className="type-h2 text-fg-strong">Set up once, then forget about it</h2>
          <ol className="mt-10 grid gap-8">
            {steps.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[2rem_1fr]">
                <span className="font-mono text-sm leading-7 text-brand">{i + 1}</span>
                <div>
                  <h3 className="type-title text-fg">{title}</h3>
                  <p className="mt-1 max-w-[42ch] text-[15px] leading-6 text-fg-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <Window
          title="Terminal preview"
          actions={<CopyButton value="npx sloplessui init" />}
          className="min-w-0 self-center"
        >
          <div
            tabIndex={0}
            className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] whitespace-nowrap text-fg-muted -outline-offset-2 md:p-6"
          >
            <p>
              <span className="text-fg-subtle">$ </span>
              <span className="text-fg">npx sloplessui init</span>
            </p>
            <p className="mt-4">
              Stack <span className="text-fg">Next.js, Tailwind CSS</span>
            </p>
            <p>
              Agents <span className="text-fg">Claude Code, Cursor</span>
            </p>
            <p>
              Preset <span className="text-fg">devtool-noir</span>
            </p>
            <ul className="mt-4">
              {files.map((file) => (
                <li key={file} className="flex items-center gap-2">
                  <Check aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-success" />
                  {file}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              <span className="text-fg-subtle">$ </span>
              <span aria-hidden className="caret inline-block h-4 w-2 bg-fg align-text-bottom" />
            </p>
          </div>
        </Window>
      </div>
    </section>
  );
}

const statement =
  "Good design shouldn’t depend on how well you can describe it. It should be something your tools already know.";

export function Statement() {
  return (
    <section className="statement border-t border-line-subtle">
      <div className="container-page py-32 lg:py-56">
        <p className="max-w-6xl font-display text-[clamp(2.25rem,4.6vw+0.5rem,4.5rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-fg-strong">
          {statement.split(" ").map((word, i) => (
            <span key={i} className="statement-word" style={{ "--i": i } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="border-t border-line-subtle">
      <div className="container-page flex flex-col gap-10 py-24 lg:flex-row lg:items-end lg:justify-between lg:py-40">
        <div>
          <h2 className="type-display text-fg-strong">Ship it slopless.</h2>
          <p className="type-lead mt-6 max-w-[48ch] text-fg-muted">
            Foundations, platforms and the CLI will be free and open source.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/docs" size="lg" arrow>
            Get started
          </ButtonLink>
          <ButtonLink href="/presets" size="lg" variant="secondary">
            View presets
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
