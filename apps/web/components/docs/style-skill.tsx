import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { InstallTabs } from "@/components/styles/install-tabs";
import { StyleScreen } from "@/components/styles/screen";
import { Palette, ShapeSpecimen, TypeSpecimen } from "@/components/styles/specimens";
import { StatusBadge } from "@/components/styles/style-card";
import { TabsList, TabsPanel, TabsRoot, TabsTab } from "@/components/styles/tabs";
import { CopyButton } from "@/components/ui/copy-button";
import { categories, getStyle, styles } from "@/lib/styles/catalog";
import { previewFontVariables } from "@/lib/styles/fonts";
import { exampleLabels, type ExampleKind, type StyleSkill } from "@/lib/styles/types";
import { cn } from "@/lib/utils";

/*
 * Docs sections for a style skill, all read from the style catalog
 * (lib/styles/data), so the docs and the /skills pages never disagree.
 */

function styleFor(slug: string): StyleSkill {
  const style = getStyle(slug);
  if (!style) throw new Error(`Unknown style skill in docs: ${slug}`);
  return style;
}

const tabClass =
  "relative inline-flex h-10 items-center px-2 text-sm font-medium text-fg-muted -outline-offset-2 transition-colors duration-[120ms] after:absolute after:inset-x-2 after:bottom-0 after:h-px after:bg-fg-strong after:opacity-0 hover:text-fg aria-selected:text-fg-strong aria-selected:after:opacity-100";

export function StylePreview({ slug }: { slug: string }) {
  const style = styleFor(slug);
  return (
    <div className={cn("not-prose my-6", previewFontVariables)}>
      <TabsRoot defaultValue={style.examples[0]} className="overflow-hidden rounded-md border border-line-strong bg-canvas">
        <div className="flex items-center justify-between gap-3 pr-3">
          <TabsList aria-label="Example screen" className="flex gap-1 overflow-x-auto px-2">
            {style.examples.map((kind) => (
              <TabsTab key={kind} value={kind} className={tabClass}>
                {exampleLabels[kind]}
              </TabsTab>
            ))}
          </TabsList>
          <StatusBadge status={style.status} />
        </div>
        {style.examples.map((kind) => (
          <TabsPanel key={kind} value={kind} className="border-t border-line-strong -outline-offset-2">
            <StyleScreen tokens={style.tokens} kind={kind} />
          </TabsPanel>
        ))}
      </TabsRoot>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
        <Link href={`/skills/${style.slug}`} className="inline-flex items-center gap-1 font-medium text-fg-muted transition-colors hover:text-fg">
          Open in the catalog
          <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5" />
        </Link>
        <Link href={`/showcase?style=${style.slug}`} className="inline-flex items-center gap-1 font-medium text-fg-muted transition-colors hover:text-fg">
          See it in the showcase
          <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}

function List({ items, good }: { items: string[]; good: boolean }) {
  const Icon = good ? Check : X;
  return (
    <ul className="mt-2 grid gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Icon aria-hidden strokeWidth={1.5} className={cn("mt-1 size-4 shrink-0", good ? "text-success" : "text-danger")} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function StyleOverview({ slug }: { slug: string }) {
  const style = styleFor(slug);
  return (
    <>
      <p>{style.description}</p>
      <p>
        <strong>Main traits:</strong> {style.traits.join(", ").toLowerCase()}.
      </p>
      <div className="not-prose my-5 grid gap-px overflow-hidden rounded-md border border-line-strong bg-line-strong text-[0.9375em] leading-[1.6] text-fg-muted sm:grid-cols-2">
        <div className="bg-canvas p-4">
          <p className="font-medium text-fg">Good for</p>
          <List items={style.bestFor} good />
        </div>
        <div className="bg-canvas p-4">
          <p className="font-medium text-fg">Not for</p>
          <List items={style.avoid} good={false} />
        </div>
      </div>
    </>
  );
}

export function StyleTokens({ slug }: { slug: string }) {
  const style = styleFor(slug);
  return (
    <>
      <p>The starting values. Your design profile replaces the accent, fonts and radius.</p>
      <div className={cn("not-prose my-5 grid gap-4", previewFontVariables)}>
        <Palette tokens={style.tokens} />
        <TypeSpecimen tokens={style.tokens} />
        <ShapeSpecimen tokens={style.tokens} />
      </div>
    </>
  );
}

export function StyleRules({ slug }: { slug: string }) {
  const style = styleFor(slug);
  return (
    <>
      <p>What the agent checks while it builds. Every skill also enforces contrast, interaction states and reduced motion.</p>
      <div className="not-prose my-5 grid gap-6 text-[0.9375em] leading-[1.6] text-fg-muted sm:grid-cols-2">
        <div>
          <p className="font-medium text-fg">Do</p>
          <List items={style.dos} good />
        </div>
        <div>
          <p className="font-medium text-fg">Don&apos;t</p>
          <List items={style.donts} good={false} />
        </div>
      </div>
    </>
  );
}

export function StyleInstall({ slug }: { slug: string }) {
  const style = styleFor(slug);
  return (
    <>
      <p>One command finds the agents in your project and writes the skill where each one reads it.</p>
      <InstallTabs args={`sloplessui add ${style.slug}`} className="not-prose my-5" />
      <table>
        <thead>
          <tr>
            <th>Agent</th>
            <th>File</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Claude Code", `.claude/skills/${style.slug}/SKILL.md`],
            ["Cursor", `.cursor/rules/${style.slug}.mdc`],
            ["GitHub Copilot", `.github/instructions/${style.slug}.instructions.md`],
            ["Windsurf", `.windsurf/rules/${style.slug}.md`],
            ["Codex, Gemini CLI, Cline", "A section in AGENTS.md"],
          ].map(([agent, file]) => (
            <tr key={agent}>
              <td>{agent}</td>
              <td>
                <code>{file}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

const prompts: Record<ExampleKind, (name: string) => string> = {
  landing: (name) => `Build a landing page for a note-taking app in the ${name} style.`,
  dashboard: (name) => `Build an invoices dashboard in the ${name} style: four stats, a revenue chart and a table.`,
  pricing: (name) => `Build a pricing page with three plans and a monthly and yearly switch, in the ${name} style.`,
  mobile: (name) => `Design the home screen of a fitness app in the ${name} style.`,
  article: (name) => `Lay out a long-form article page with a pull quote, in the ${name} style.`,
  store: (name) => `Build a product listing page for a clothing store in the ${name} style.`,
  chat: (name) => `Build a chat screen with a thread list and quick replies, in the ${name} style.`,
};

export function StyleUsage({ slug }: { slug: string }) {
  const style = styleFor(slug);
  return (
    <>
      <p>
        Ask for the screen; you do not need to describe the look. Set your own accent and fonts in your{" "}
        <Link href="/docs/design-profile">design profile</Link>.
      </p>
      <ul className="not-prose my-5 grid gap-2">
        {style.examples.map((kind) => {
          const prompt = prompts[kind](style.name);
          return (
            <li key={kind} className="flex items-start gap-3 rounded-md border border-line-strong bg-surface-1 py-1.5 pr-1.5 pl-4">
              <span className="flex-1 py-1.5 text-[0.9375em] leading-[1.6] text-fg">{prompt}</span>
              <CopyButton value={prompt} />
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** Every skill by category, for the docs Skills overview. */
export function SkillCatalog() {
  return (
    <div className="not-prose mt-8 grid gap-10">
      {categories.map((category) => {
        const group = styles.filter((style) => style.category === category.slug);
        return (
          <section key={category.slug} aria-labelledby={`cat-${category.slug}`}>
            <div className="flex items-baseline justify-between gap-4 border-b border-line-subtle pb-2">
              <h2 id={`cat-${category.slug}`} className="text-[1.125em] font-semibold tracking-[-0.03em] text-fg">
                {category.name}
              </h2>
              <span className="font-mono text-xs text-fg-subtle">{group.length}</span>
            </div>
            <ul className="mt-2 grid sm:grid-cols-2 sm:gap-x-6">
              {group.map((style) => (
                <li key={style.slug}>
                  <Link
                    href={`/docs/skills/${style.slug}`}
                    className="group flex items-center gap-3 border-b border-line-subtle py-2.5 transition-colors"
                  >
                    <span aria-hidden className="size-3 shrink-0 rounded-[3px] inset-ring inset-ring-line" style={{ background: style.tokens.accent }} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-fg transition-colors group-hover:text-fg-strong">{style.name}</span>
                      <span className="block truncate text-[13px] text-fg-muted">{style.style}</span>
                    </span>
                    {style.status === "available" ? <StatusBadge status="available" /> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
