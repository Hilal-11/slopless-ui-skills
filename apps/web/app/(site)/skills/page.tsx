import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Breadcrumb, PageBackdrop, PageHead } from "@/components/styles/page-hero";
import { SkillsBrowser } from "@/components/styles/skills-browser";
import { ButtonLink } from "@/components/ui/button";
import { categories, styles } from "@/lib/styles/catalog";
import { previewFontVariables } from "@/lib/styles/fonts";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "UI style skills for AI coding agents: minimal, Swiss, glass, brutalist, editorial and more, each with tokens, rules and examples.",
};

const steps = [
  {
    title: "Pick a style",
    body: "Each skill teaches your agent one visual direction: tokens, type, layout and the rules that keep it from looking generated.",
  },
  {
    title: "Install it",
    body: "One command writes the skill where your agent reads it: Claude Code, Cursor, Copilot, Windsurf and others.",
  },
  {
    title: "Prompt as usual",
    body: "Ask for a page or a screen. The agent applies the style without you describing it.",
  },
];

export default function SkillsPage() {
  const available = styles.filter((style) => style.status === "available").length;
  return (
    <div className={`relative isolate ${previewFontVariables}`}>
      <SmoothScroll />
      <PageBackdrop variant="blocks" />
      <div className="container-page pt-10 pb-24 lg:pt-14 lg:pb-36">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Skills" }]} />
        <PageHead
          title="Skills"
          description={`${styles.length} UI styles your agent can build in. ${available} ${available === 1 ? "is" : "are"} available today; the rest are planned and shown so you can see where the catalog is going.`}
          actions={
            <>
              <ButtonLink href="/docs/quickstart" arrow>
                Get started
              </ButtonLink>
              <ButtonLink href="/showcase" variant="secondary" size="sm">
                Showcase
              </ButtonLink>
            </>
          }
        />
        <p className="mt-10 font-mono text-xs text-fg-subtle">
          {styles.length} styles · {categories.length} categories · {available} available
        </p>

        <div className="mt-6">
          <SkillsBrowser />
        </div>

        <section aria-labelledby="how-title" className="mt-32 border-t border-line-subtle pt-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 id="how-title" className="type-section text-fg-strong">
              How a style skill works
            </h2>
            <Link
              href="/docs/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              How it works
              <ArrowRight aria-hidden strokeWidth={1.5} className="size-4" />
            </Link>
          </div>
          <ol className="mt-8 grid gap-10 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="reveal">
                <span className="font-mono text-xs text-brand">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-[15px] font-semibold tracking-[-0.02em] text-fg-strong">{step.title}</h3>
                <p className="type-body mt-1.5 text-fg-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
