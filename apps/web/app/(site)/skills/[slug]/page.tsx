import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Breadcrumb, PageBackdrop } from "@/components/styles/page-hero";
import { StyleScreen } from "@/components/styles/screen";
import { Palette, ShapeSpecimen, TypeSpecimen } from "@/components/styles/specimens";
import { StatusBadge, StyleCard } from "@/components/styles/style-card";
import { TabsList, TabsPanel, TabsRoot, TabsTab } from "@/components/styles/tabs";
import { InstallTabs } from "@/components/styles/install-tabs";
import { Code } from "@/components/ui/code";
import { CopyButton } from "@/components/ui/copy-button";
import { fontAdvice, shadowNotes } from "@/lib/styles/css";
import { getCategory, getStyle, neighbours, relatedStyles, styles } from "@/lib/styles/catalog";
import { previewFontVariables } from "@/lib/styles/fonts";
import { ecosystems, exampleLabels, type ExampleKind, type StyleSkill } from "@/lib/styles/types";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return styles.map((style) => ({ slug: style.slug }));
}

export async function generateMetadata({ params }: PageProps<"/skills/[slug]">): Promise<Metadata> {
  const style = getStyle((await params).slug);
  if (!style) return {};
  return { title: `${style.name} UI skill`, description: style.description };
}

const tabClass =
  "h-9 shrink-0 rounded-md px-3 text-sm font-medium text-fg-muted -outline-offset-2 transition-colors duration-[120ms] hover:text-fg active:opacity-80 aria-selected:bg-surface-4 aria-selected:text-fg";

const prompts: Record<ExampleKind, (name: string) => string> = {
  landing: (name) => `Build a landing page for a note-taking app in the ${name} style.`,
  dashboard: (name) => `Build an invoices dashboard in the ${name} style: four stats, a revenue chart and a table of the latest invoices.`,
  pricing: (name) => `Build a pricing page with three plans and a monthly and yearly switch, in the ${name} style.`,
  mobile: (name) => `Design the home screen of a fitness app in the ${name} style.`,
  article: (name) => `Lay out a long-form article page with a pull quote, in the ${name} style.`,
  store: (name) => `Build a product listing page for a clothing store in the ${name} style.`,
  chat: (name) => `Build a chat screen with a thread list and quick replies, in the ${name} style.`,
};

const agentTargets = (slug: string) => [
  ["Claude Code", `.claude/skills/${slug}/SKILL.md`],
  ["Cursor", `.cursor/rules/${slug}.mdc`],
  ["GitHub Copilot", `.github/instructions/${slug}.instructions.md`],
  ["Windsurf", `.windsurf/rules/${slug}.md`],
  ["Codex, Gemini CLI, Cline", "A section in AGENTS.md"],
];

const firstFont = (names: string) => names.split(/,| or /)[0].trim();

function configFor(style: StyleSkill) {
  const t = style.tokens;
  return JSON.stringify(
    {
      brand: { name: "Your product" },
      density: t.density === "airy" ? "spacious" : t.density === "dense" ? "compact" : "comfortable",
      tokens: {
        color: { accent: t.accent },
        font: { display: firstFont(fontAdvice[t.display].names), sans: firstFont(fontAdvice[t.body].names) },
        radius: { md: t.radius >= 999 ? 999 : Math.max(t.radius - 4, 0), xl: t.radius >= 999 ? 24 : t.radius },
      },
      targets: ["claude-code", "cursor"],
      skills: [style.slug],
    },
    null,
    2,
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 border-t border-line-subtle pt-10">
      <h2 id={`${id}-title`} className="type-section text-fg-strong">
        {title}
      </h2>
      {intro ? <p className="type-body mt-2 max-w-[62ch] text-fg-muted">{intro}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}

const sections = [
  ["overview", "Overview"],
  ["tokens", "Design tokens"],
  ["rules", "Rules"],
  ["install", "Installation"],
  ["usage", "Usage"],
  ["examples", "Examples"],
];

export default async function SkillPage({ params }: PageProps<"/skills/[slug]">) {
  const style = getStyle((await params).slug);
  if (!style) notFound();

  const category = getCategory(style.category);
  const related = relatedStyles(style, 3);
  const { previous, next } = neighbours(style);
  const available = style.status === "available";
  const t = style.tokens;

  return (
    <div className={`relative isolate ${previewFontVariables}`}>
      <SmoothScroll />
      <PageBackdrop variant="blocks" />
      <div className="container-page pt-10 pb-24 lg:pt-14 lg:pb-36">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Skills", href: "/skills" },
            { label: category.name, href: `/skills?category=${category.slug}` },
            { label: style.name },
          ]}
        />

        <header className="mt-7 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[13px] text-fg-muted">{style.slug}</span>
              <StatusBadge status={style.status} />
            </div>
            <h1 className="type-page mt-3 text-fg-strong">{style.name}</h1>
            <p className="mt-1 text-[15px] font-medium tracking-[-0.01em] text-fg-muted">{style.style}</p>
            <p className="type-body mt-4 max-w-[60ch] text-fg-muted">{style.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Main traits">
              {style.traits.map((trait) => (
                <li key={trait} className="rounded-full border border-line px-3 py-1 text-[13px] text-fg-muted">
                  {trait}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <p className="type-eyebrow text-fg-subtle">Install</p>
            <InstallTabs args={`sloplessui add ${style.slug}`} className="mt-3" />
            <p className="mt-3 text-[13px] leading-5 text-fg-subtle">
              {available
                ? "The CLI is in development. Until it ships, install by hand from the steps below."
                : "This skill is planned. The command works once it ships."}
            </p>
          </div>
        </header>

        <TabsRoot defaultValue={style.examples[0]} className="mt-12 lg:mt-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TabsList aria-label="Example screen" className="flex gap-1 rounded-lg bg-surface-2 p-1">
              {style.examples.map((kind) => (
                <TabsTab key={kind} value={kind} className={tabClass}>
                  {exampleLabels[kind]}
                </TabsTab>
              ))}
            </TabsList>
            <Link
              href={`/showcase?style=${style.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              More in the showcase
              <ArrowRight aria-hidden strokeWidth={1.5} className="size-4" />
            </Link>
          </div>
          {style.examples.map((kind) => (
            <TabsPanel key={kind} value={kind} className="mt-4 -outline-offset-2">
              <figure className="overflow-hidden rounded-[20px] border border-line">
                <StyleScreen tokens={t} kind={kind} />
                <figcaption className="sr-only">
                  {exampleLabels[kind]} drawn in the {style.name} style
                </figcaption>
              </figure>
            </TabsPanel>
          ))}
        </TabsRoot>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <aside className="lg:order-2 lg:col-span-3 lg:col-start-10">
            <div className="grid gap-10 lg:sticky lg:top-28">
              <nav aria-label="On this page" className="hidden lg:block">
                <p className="type-eyebrow text-fg-subtle">On this page</p>
                <ul className="mt-3 grid gap-1">
                  {sections.map(([id, label]) => (
                    <li key={id}>
                      <a href={`#${id}`} className="inline-flex rounded-xs py-1 text-sm text-fg-muted transition-colors hover:text-fg">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div>
                <p className="type-eyebrow text-fg-subtle">At a glance</p>
                <dl className="mt-3 text-sm">
                  {[
                    ["Category", category.name],
                    ["Platforms", style.platforms.map((p) => ecosystems.find((e) => e.id === p)?.label).join(", ")],
                    ["Theme", t.mode === "dark" ? "Dark" : "Light"],
                    ["Display font", firstFont(fontAdvice[t.display].names)],
                    ["Body font", firstFont(fontAdvice[t.body].names)],
                    ["Corners", t.radius >= 999 ? "Pill" : `${t.radius}px`],
                    ["Depth", shadowNotes[t.shadow].split(/[.;:]/)[0]],
                    ["Density", t.density === "airy" ? "Airy" : t.density === "dense" ? "Dense" : "Normal"],
                  ].map(([term, value]) => (
                    <div key={term} className="flex justify-between gap-4 border-b border-line-subtle py-2.5">
                      <dt className="shrink-0 text-fg-muted">{term}</dt>
                      <dd className="text-right text-fg">{value}</dd>
                    </div>
                  ))}
                </dl>
                {style.docsPath ? (
                  <Link href={style.docsPath} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-fg-strong">
                    Full documentation
                    <ArrowRight aria-hidden strokeWidth={1.5} className="size-4" />
                  </Link>
                ) : null}
              </div>
            </div>
          </aside>

          <div className="grid min-w-0 gap-20 lg:order-1 lg:col-span-8">
            <Section id="overview" title="Overview" intro={`${style.summary} Here is when it fits and when it does not.`}>
              <div className="grid gap-px overflow-hidden rounded-lg border border-line-subtle bg-line-subtle sm:grid-cols-2">
                <div className="bg-canvas p-6">
                  <h3 className="text-sm font-medium text-fg">Good for</h3>
                  <ul className="mt-4 grid gap-3">
                    {style.bestFor.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] text-fg-muted">
                        <Check aria-hidden strokeWidth={1.5} className="mt-0.5 size-4 shrink-0 text-success" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-canvas p-6">
                  <h3 className="text-sm font-medium text-fg">Not for</h3>
                  <ul className="mt-4 grid gap-3">
                    {style.avoid.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] text-fg-muted">
                        <X aria-hidden strokeWidth={1.5} className="mt-0.5 size-4 shrink-0 text-danger" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>

            <Section id="tokens" title="Design tokens" intro="The starting values the skill gives your agent. Your own accent, fonts and radius replace them when your design profile sets them.">
              <div className="grid gap-8">
                <Palette tokens={t} />
                <TypeSpecimen tokens={t} />
                <ShapeSpecimen tokens={t} />
              </div>
            </Section>

            <Section id="rules" title="Rules" intro="What the agent checks while it builds. Every skill also enforces contrast, interaction states and reduced motion.">
              <div className="grid gap-8 sm:grid-cols-2">
                {[
                  ["Do", style.dos, Check, "text-success"],
                  ["Don't", style.donts, X, "text-danger"],
                ].map(([title, items, Icon, tone]) => {
                  const RuleIcon = Icon as typeof Check;
                  return (
                    <div key={title as string}>
                      <h3 className="text-sm font-medium text-fg">{title as string}</h3>
                      <ol className="mt-3 border-t border-line-subtle">
                        {(items as string[]).map((rule) => (
                          <li key={rule} className="flex gap-3 border-b border-line-subtle py-3.5 text-[15px] leading-6 text-fg-muted">
                            <RuleIcon aria-hidden strokeWidth={1.5} className={cn("mt-1 size-4 shrink-0", tone as string)} />
                            {rule}
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                })}
              </div>
            </Section>

            <Section id="install" title="Installation" intro="One command finds the agents in your project and writes the skill where each one reads it.">
              <div className="grid gap-10">
                <InstallTabs args={`sloplessui add ${style.slug}`} />

                <div>
                  <h3 className="text-sm font-medium text-fg">Where it goes</h3>
                  <dl className="mt-3 border-t border-line-subtle text-sm">
                    {agentTargets(style.slug).map(([agent, target]) => (
                      <div key={agent} className="flex flex-col gap-1 border-b border-line-subtle py-3 sm:flex-row sm:justify-between sm:gap-6">
                        <dt className="text-fg-muted">{agent}</dt>
                        <dd className="font-mono text-[13px] break-all text-fg">{target}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {available && style.source ? (
                  <div className="rounded-lg border border-line bg-surface-2 p-6">
                    <h3 className="text-sm font-medium text-fg">Install by hand today</h3>
                    <ol className="mt-4 grid gap-3 text-[15px] leading-6 text-fg-muted">
                      <li>
                        <span className="mr-2 font-mono text-xs text-brand">01</span>
                        Copy the{" "}
                        <a href={`${site.github}/tree/main/${style.source}`} className="inline-flex items-center gap-0.5 text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                          skill folder
                          <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5" />
                        </a>{" "}
                        into <code className="font-mono text-[13px] text-fg">.claude/skills/</code> in your project.
                      </li>
                      <li>
                        <span className="mr-2 font-mono text-xs text-brand">02</span>
                        For other agents, copy{" "}
                        <a href={`${site.github}/blob/main/DESIGN.md`} className="inline-flex items-center gap-0.5 text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                          DESIGN.md
                          <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5" />
                        </a>{" "}
                        to your project root and point to it from <code className="font-mono text-[13px] text-fg">AGENTS.md</code>.
                      </li>
                    </ol>
                  </div>
                ) : null}
              </div>
            </Section>

            <Section id="usage" title="Usage" intro="You do not need to describe the style once the skill is installed. Ask for the screen; the agent loads the skill when it builds UI.">
              <div className="grid gap-10">
                <div>
                  <h3 className="text-sm font-medium text-fg">Example prompts</h3>
                  <ul className="mt-3 grid gap-2">
                    {style.examples.map((kind) => {
                      const prompt = prompts[kind](style.name);
                      return (
                        <li key={kind} className="flex items-start gap-3 rounded-md border border-line-subtle bg-surface-1 py-2 pr-2 pl-4">
                          <p className="flex-1 py-1.5 text-[15px] leading-6 text-fg">{prompt}</p>
                          <CopyButton value={prompt} />
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-fg">Make it yours</h3>
                  <p className="type-body mt-2 max-w-[62ch] text-fg-muted">
                    <code className="font-mono text-[13px] text-fg">init</code> writes a design profile. Change the accent, fonts and radius there; the skill keeps its rules and uses your values. The format is a{" "}
                    <Link href="/docs/design-profile" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                      draft
                    </Link>
                    .
                  </p>
                  <InstallTabs args="sloplessui init" className="mt-4" />
                  <div className="relative mt-4 overflow-hidden rounded-md border border-line-strong bg-surface-1">
                    <div className="flex h-10 items-center border-b border-line-strong bg-canvas px-4 font-mono text-[13px] text-fg-muted">
                      slopless.config.json
                    </div>
                    <Code code={configFor(style)} />
                    <CopyButton value={configFor(style)} className="absolute top-1.5 right-1.5" />
                  </div>
                </div>
              </div>
            </Section>

            <Section id="examples" title="Examples" intro={`The same ${style.name} rules applied to different kinds of product.`}>
              <ul className="grid gap-8 sm:grid-cols-2">
                {style.examples.map((kind) => (
                  <li key={kind} className="reveal">
                    <div className="overflow-hidden rounded-[14px] border border-line-subtle">
                      <StyleScreen tokens={t} kind={kind} lite />
                    </div>
                    <p className="mt-3 text-sm text-fg">{exampleLabels[kind]}</p>
                  </li>
                ))}
              </ul>
              <Link
                href={`/showcase?style=${style.slug}`}
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
              >
                Open in the showcase
                <ArrowRight aria-hidden strokeWidth={1.5} className="size-4" />
              </Link>
            </Section>
          </div>
        </div>

        {related.length ? (
          <section aria-labelledby="related-title" className="mt-28 border-t border-line-subtle pt-10">
            <div className="flex items-end justify-between gap-4">
              <h2 id="related-title" className="type-section text-fg-strong">
                More in {category.name}
              </h2>
              <Link href={`/skills?category=${category.slug}`} className="text-sm font-medium text-fg-muted transition-colors hover:text-fg">
                See all
              </Link>
            </div>
            <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((entry) => (
                <li key={entry.slug}>
                  <StyleCard style={entry} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <nav aria-label="More skills" className="mt-20 grid gap-4 border-t border-line-subtle pt-8 sm:grid-cols-2">
          <Link href={`/skills/${previous.slug}`} className="group rounded-lg border border-line-subtle p-5 transition-colors hover:border-line-strong hover:bg-surface-1">
            <span className="inline-flex items-center gap-1.5 text-[13px] text-fg-subtle">
              <ArrowLeft aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
              Previous
            </span>
            <span className="mt-1.5 block font-medium text-fg">{previous.name}</span>
          </Link>
          <Link href={`/skills/${next.slug}`} className="group rounded-lg border border-line-subtle p-5 text-right transition-colors hover:border-line-strong hover:bg-surface-1">
            <span className="inline-flex items-center gap-1.5 text-[13px] text-fg-subtle">
              Next
              <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-1.5 block font-medium text-fg">{next.name}</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
