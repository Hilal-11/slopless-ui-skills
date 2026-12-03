import type { ReactNode } from "react";
import { FileCode, Layers, ScanSearch, SlidersHorizontal, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TextLink } from "@/components/ui/button";
import { Code } from "@/components/ui/code";
import { layers } from "@/lib/catalog";
import { cn } from "@/lib/utils";

function Tile({
  icon: Icon,
  title,
  description,
  href,
  link,
  badge,
  className,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  link: string;
  badge?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article
      className={cn(
        "reveal group relative flex flex-col overflow-hidden rounded-xl border border-line-subtle bg-surface-1 transition-colors duration-200 hover:border-line",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-(--sheen) to-transparent"
      />
      <div className="relative h-72 overflow-hidden mask-[linear-gradient(to_bottom,#000_72%,transparent)]">
        <div className="transition-transform duration-200 ease-out group-hover:-translate-y-1">
          {children}
        </div>
      </div>
      <div className="mt-auto p-6 md:p-8">
        <div className="flex items-center gap-3">
          <Icon aria-hidden strokeWidth={1.5} className="size-5 text-fg-muted" />
          {badge ? <Badge>{badge}</Badge> : null}
        </div>
        <h3 className="type-h3 mt-4 text-fg-strong">{title}</h3>
        <p className="mt-2 max-w-[52ch] text-[15px] leading-6 text-fg-muted">{description}</p>
        <TextLink href={href} className="mt-4">
          {link}
        </TextLink>
      </div>
    </article>
  );
}

const profile = `{
  "name": "northwind",
  "preset": "devtool-noir",
  "density": "comfortable",
  "targets": ["claude-code", "cursor"],
  "tokens": {
    "color": { "accent": "#ff7a4d" },
    "spacing": [4, 8, 12, 16, 24, 32, 48]
  }
}`;

const outputs = [
  ["Claude Code", ".claude/skills/forms/SKILL.md"],
  ["Cursor", ".cursor/rules/slopless-forms.mdc"],
  ["Copilot", ".github/instructions/forms.instructions.md"],
  ["Windsurf", ".windsurf/rules/forms.md"],
];

const issues = [
  ["app/page.tsx:18", "Text contrast is 2.9:1", "Fails", "danger"],
  ["app/page.tsx:42", "Emoji used as an icon", "Warning", "warning"],
  ["ui/button.tsx:9", "No focus-visible style", "Fails", "danger"],
  ["ui/card.tsx:14", "Spacing not on the scale", "Warning", "warning"],
  ["ui/table.tsx:31", "No empty state", "Warning", "warning"],
] as const;

export function Bento() {
  return (
    <section className="container-page pb-20 lg:pb-36">
      <h2 className="type-h1 max-w-4xl text-fg-strong">
        A design team’s judgment. <br className="hidden md:block" />
        <span className="text-fg-subtle">Packaged for your agent.</span>
      </h2>

      <div className="mt-12 grid gap-4 md:gap-6 lg:mt-16 lg:grid-cols-12">
        <Tile
          className="lg:col-span-7"
          icon={Layers}
          title="Skills that stack"
          description="Seven layers, from spacing to industry patterns. Each adds its own rules and never repeats the layer below."
          href="/skills"
          link="See every layer"
        >
          <ol className="px-6 pt-4 md:px-8 md:pt-6">
            {layers.map((layer) => (
              <li
                key={layer.code}
                className="flex h-12 items-center gap-5 border-b border-line-subtle text-sm"
              >
                <span className="font-mono text-[13px] text-brand">{layer.code}</span>
                <span className="w-28 font-medium text-fg">{layer.name}</span>
                <span className="truncate text-fg-muted max-sm:hidden">{layer.summary}</span>
              </li>
            ))}
          </ol>
        </Tile>

        <Tile
          className="lg:col-span-5"
          icon={SlidersHorizontal}
          title="Your identity, not ours"
          description="A design profile holds your colors, type and density. Skills read from it, so two projects never have to look alike."
          href="/docs/concepts/design-profile"
          link="Read about profiles"
        >
          <Code code={profile} className="px-6 pt-6 md:px-8 md:pt-8" />
        </Tile>

        <Tile
          className="lg:col-span-5"
          icon={FileCode}
          title="Written once, used everywhere"
          description="One source for each skill, compiled into the format your agent reads."
          href="/docs/guides/agents"
          link="Supported agents"
        >
          <ul className="px-6 pt-4 md:px-8 md:pt-6">
            {outputs.map(([agent, path]) => (
              <li key={agent} className="border-b border-line-subtle py-2.5">
                <span className="block text-sm font-medium text-fg">{agent}</span>
                <span className="block truncate font-mono text-[13px] text-fg-muted">{path}</span>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile
          className="lg:col-span-7"
          icon={ScanSearch}
          badge="Planned"
          title="Audit what already shipped"
          description="Point the CLI at existing code and get each problem with its file, line and the rule it breaks."
          href="/docs/reference/cli"
          link="See the CLI"
        >
          <ul className="px-6 pt-4 md:px-8 md:pt-6">
            {issues.map(([file, text, label, tone]) => (
              <li
                key={file}
                className="flex h-13 items-center gap-5 border-b border-line-subtle text-sm"
              >
                <span className="w-36 shrink-0 font-mono text-[13px] text-fg-muted max-sm:hidden">
                  {file}
                </span>
                <span className="min-w-0 flex-1 truncate text-fg">{text}</span>
                <Badge tone={tone}>{label}</Badge>
              </li>
            ))}
          </ul>
        </Tile>
      </div>
    </section>
  );
}
