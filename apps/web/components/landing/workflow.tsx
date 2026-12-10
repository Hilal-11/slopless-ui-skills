import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Pattern } from "@/components/ui/pattern";

/* Colours shared with the docs code blocks (see --syntax-* in globals.css). */
const command = { color: "var(--syntax-command)" };
const string = { color: "var(--syntax-argument)" };
const key = { color: "var(--syntax-flag)" };

function Step({
  number,
  title,
  text,
  file,
  badge,
  copy,
  children,
}: {
  number: number;
  title: string;
  text: string;
  file: string;
  badge?: string;
  copy?: string;
  children: ReactNode;
}) {
  return (
    <li className="flex flex-col rounded-xl border border-line-subtle bg-surface-1 p-2">
      <div className="px-4 pt-4 pb-5">
        <span className="font-mono text-xs text-brand">{String(number).padStart(2, "0")}</span>
        <h3 className="mt-2 text-[15px] font-semibold tracking-[-0.02em] text-fg-strong">{title}</h3>
        <p className="mt-1 text-sm leading-[1.6] text-fg-muted">{text}</p>
      </div>
      <div className="mt-auto overflow-hidden rounded-lg border border-line-subtle bg-canvas">
        <div className="flex h-9 items-center gap-2 border-b border-line-subtle pr-1 pl-3.5">
          <span className="font-mono text-[11px] text-fg-subtle">{file}</span>
          {badge ? (
            <span className="rounded-[5px] bg-surface-3 px-1.5 py-px text-[10px] font-medium text-fg-muted">{badge}</span>
          ) : null}
          {copy ? <CopyButton value={copy} className="ml-auto size-7" /> : null}
        </div>
        <pre className="h-[106px] overflow-x-auto px-3.5 py-3 font-mono text-[12px] leading-[1.7] text-fg-muted">
          <code>{children}</code>
        </pre>
      </div>
    </li>
  );
}

export function Workflow() {
  return (
    <section aria-labelledby="setup-title" className="container-page pb-20 lg:pb-36">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 id="setup-title" className="type-h2 text-fg-strong">
          Set up once, then forget about it
        </h2>
        <p className="max-w-[42ch] text-[15px] leading-6 text-fg-muted">
          Three steps. After that you never describe the design again.
        </p>
      </div>

      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        <Step
          number={1}
          title="Install"
          text="Run init once in your project, then add the skills you want."
          file="terminal"
          copy="npx sloplessui init"
        >
          <span className="block">
            <span className="text-fg-subtle">$ </span>
            <span style={command}>npx</span> <span style={string}>sloplessui init</span>
          </span>
          <span className="block">
            <span className="text-fg-subtle">$ </span>
            <span style={command}>npx</span> <span style={string}>sloplessui add devtool-noir-agent-skill</span>
          </span>
          <span className="block">
            <span className="text-success">✓</span> .claude/skills/devtool-noir-agent-skill
          </span>
        </Step>

        <Step
          number={2}
          title="Set the direction"
          text="Pick a style skill and set your accent and fonts. That is your design profile."
          file="slopless.config.json"
        >
          <span className="block text-fg-subtle">{"{"}</span>
          <span className="block">
            {"  "}
            <span style={key}>&quot;skills&quot;</span>: [<span style={string}>&quot;devtool-noir-agent-skill&quot;</span>],
          </span>
          <span className="block">
            {"  "}
            <span style={key}>&quot;accent&quot;</span>: <span style={string}>&quot;#e30613&quot;</span>
          </span>
          <span className="block text-fg-subtle">{"}"}</span>
        </Step>

        <Step
          number={3}
          title="Build as usual"
          text="Prompt your agent the way you do today. It loads the skill and checks its work."
          file="claude code"
        >
          <span className="block">
            <span className="text-fg-subtle">&gt; </span>
            <span className="text-fg">Build the pricing page.</span>
          </span>
          <span className="block">
            <span className="text-fg-subtle">• </span>Using devtool-noir-agent-skill and your profile
          </span>
          <span className="block">
            <span className="text-success">✓</span> Self-check passed
          </span>
        </Step>
      </ol>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="container-page pb-24 lg:pb-32">
      <div className="relative isolate overflow-hidden rounded-[28px] border border-line bg-surface-1 px-6 py-20 text-center md:px-12 lg:py-28">
        <div aria-hidden className="page-rays absolute inset-0 -z-10" />
        <div aria-hidden className="page-pattern absolute inset-x-0 top-0 -z-10 h-[420px]">
          <Pattern variant="pixels" glow />
        </div>

        <p className="type-eyebrow text-fg-muted">Get started</p>
        <h2 id="cta-title" className="type-display mx-auto mt-5 max-w-[15ch] text-balance text-fg-strong">
          Stop describing the design. Install it.
        </h2>
        <p className="type-lead mx-auto mt-6 max-w-[52ch] text-fg-muted">
          Pick a skill, set your brand once, and every screen your agent writes follows the same rules.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/docs/installation" size="lg" arrow>
            Get started
          </ButtonLink>
          <ButtonLink href="/skills" size="lg" variant="secondary">
            Browse skills
          </ButtonLink>
        </div>

        <div className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-line bg-canvas/70 py-1 pr-1 pl-4 font-mono text-[13px]">
          <span aria-hidden className="text-fg-subtle select-none">
            $
          </span>
          <code>
            <span style={command}>npx</span> <span style={string}>sloplessui init</span>
          </code>
          <CopyButton value="npx sloplessui init" />
        </div>
        <p className="mt-4 text-[13px] text-fg-subtle">
          Free and open source. The CLI goes on npm soon; until then you copy one folder.
        </p>
      </div>
    </section>
  );
}
