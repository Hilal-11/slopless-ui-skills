import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  CircleDashed,
  FileCode2,
  GitBranch,
  Sparkles,
  Unlock,
} from "lucide-react";
import { PageBackdrop } from "@/components/styles/page-hero";
import { Badge } from "@/components/ui/badge";
import { CoffeeButton } from "@/components/site/coffee-button";
import { ButtonLink } from "@/components/ui/button";
import { styles } from "@/lib/styles/catalog";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Every SloplessUI plan is free while it is in preview. Pro and Team features arrive later.",
};

type Feature = { text: string; soon?: boolean };

interface Plan {
  name: string;
  description: string;
  note: string;
  status: { label: string; tone: "success" | "neutral" };
  /** A link to start; plans without one show the Buy Me a Coffee button. */
  cta?: { label: string; href: string; variant: "primary" | "secondary" };
  includes: string;
  features: Feature[];
  featured?: boolean;
}

const plans: Plan[] = [
  {
    name: "Open source",
    description: "For anyone building UI with an AI agent.",
    note: "Free forever",
    status: { label: "Available now", tone: "success" },
    cta: { label: "Get started", href: "/docs/quickstart", variant: "primary" },
    includes: "Everything you need to start:",
    featured: true,
    features: [
      { text: `Every style skill in the catalog (${styles.length} planned)` },
      {
        text: "Claude Code, Cursor, Copilot, Codex, Windsurf, Gemini CLI and Cline",
      },
      { text: "Design profile for your accent, fonts and radius" },
      { text: "Guides for React, Next.js, Vue, SvelteKit, Astro and more" },
      { text: "The sloplessui CLI", soon: true },
      { text: "Basic audit of existing UI", soon: true },
    ],
  },
  {
    name: "Pro",
    description: "For people who ship UI every week.",
    note: "Free during preview, price set at launch",
    status: { label: "In development", tone: "neutral" },
    includes: "Everything in Open source, plus:",
    features: [
      {
        text: "Pattern skills: forms, tables, dashboards, onboarding",
        soon: true,
      },
      { text: "Domain skills: fintech, e-commerce and more", soon: true },
      { text: "Visual audit from screenshots", soon: true },
      { text: "Fix mode that repairs what fails", soon: true },
      { text: "MCP server for any agent", soon: true },
    ],
  },
  {
    name: "Team",
    description: "For companies with their own design system.",
    note: "Free during preview, price set at launch",
    status: { label: "In development", tone: "neutral" },
    includes: "Everything in Pro, plus:",
    features: [
      { text: "Private skill registry", soon: true },
      { text: "Your design system turned into skills", soon: true },
      { text: "Pull request checks in CI", soon: true },
      { text: "Shared design profiles across projects", soon: true },
      { text: "Usage analytics", soon: true },
    ],
  },
];

const always = [
  {
    icon: Sparkles,
    title: "Free during preview",
    text: "Every plan costs nothing while SloplessUI is in preview.",
  },
  {
    icon: Unlock,
    title: "Open source",
    text: "The core is MIT licensed. Read it, fork it, ship it.",
  },
  {
    icon: FileCode2,
    title: "Plain files, no lock-in",
    text: "Skills live in your repo as text. Delete them any time.",
  },
  {
    icon: GitBranch,
    title: "Any agent, any stack",
    text: "Seven agents and every major web framework.",
  },
];

const faqs = [
  {
    q: "Is it really free?",
    a: "Yes. Every skill and every feature that exists today is free. You do not need an account or a card.",
  },
  {
    q: "What happens when paid plans launch?",
    a: "The open source plan stays free. Pro and Team get prices when their features ship, and you will see them here before anything changes. Nothing you use today will move behind a paywall.",
  },
  {
    q: "Can I use the skills in commercial projects?",
    a: "Yes. The open source skills are MIT licensed, so you can use them in client work and products you sell.",
  },
  {
    q: "Do I need an account?",
    a: "No. Skills are files you copy into your project. Accounts are planned for Team features such as private registries.",
  },
  {
    q: "Which agents and frameworks are supported?",
    a: "Claude Code, Cursor, GitHub Copilot, Codex, Windsurf, Gemini CLI and Cline, with guides for React, Next.js, Vue, Nuxt, SvelteKit, Astro, Angular and plain HTML.",
  },
];

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <li
      className={cn(
        "flex flex-col rounded-2xl border p-2",
        plan.featured
          ? "border-line-strong bg-surface-2 shadow-float"
          : "border-line bg-surface-1",
      )}
    >
      <div className="rounded-[12px] p-5 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[15px] font-semibold tracking-[-0.02em] text-fg-strong">
            {plan.name}
          </h2>
          <Badge tone={plan.status.tone}>{plan.status.label}</Badge>
        </div>
        <p className="mt-1 text-sm text-fg-muted">{plan.description}</p>
        <p className="mt-6 flex items-baseline gap-2">
          <span className="text-[44px] leading-none font-semibold tracking-[-0.05em] text-fg-strong tabular-nums">
            $0
          </span>
          <span className="text-sm text-fg-muted">per month</span>
        </p>
        <p className="mt-2 text-[13px] text-fg-subtle">{plan.note}</p>
        {plan.cta ? (
          <ButtonLink href={plan.cta.href} variant={plan.cta.variant} arrow={plan.featured} className="mt-6 w-full">
            {plan.cta.label}
          </ButtonLink>
        ) : (
          <CoffeeButton className="mt-6 w-full" />
        )}
      </div>

      <div className="mx-5 border-t border-dashed border-line md:mx-6" />

      <div className="p-5 pt-5 md:p-6">
        <p className="type-eyebrow text-fg-muted">Features</p>
        <p className="mt-1.5 text-sm text-fg-muted">{plan.includes}</p>
        <ul className="mt-5 grid gap-3">
          {plan.features.map((feature) => (
            <li
              key={feature.text}
              className="flex items-start gap-3 text-sm leading-[1.55]"
            >
              {feature.soon ? (
                <CircleDashed
                  aria-hidden
                  strokeWidth={1.5}
                  className="mt-0.5 size-4 shrink-0 text-fg-subtle"
                />
              ) : (
                <span
                  aria-hidden
                  className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-fg-strong text-canvas"
                >
                  <Check strokeWidth={3} className="size-2.5" />
                </span>
              )}
              <span className={feature.soon ? "text-fg-muted" : "text-fg"}>
                {feature.text}
                {feature.soon ? (
                  <span className="ml-2 rounded-[5px] bg-surface-3 px-1.5 py-px text-[11px] font-medium text-fg-muted">
                    Soon
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function PricingPage() {
  return (
    <div className="relative isolate">
      <PageBackdrop variant="pixels" />
      <div className="container-page pt-14 pb-24 lg:pt-20 lg:pb-36">
        <div className="mx-auto max-w-[1100px]">
          <header className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-1 px-3 py-1 text-[13px] font-medium text-fg">
              <span className="size-1.5 rounded-full bg-brand" />
              Free during preview
            </span>
            <h1 className="type-page mt-5 text-fg-strong">
              Plans that grow with you
            </h1>
            <p className="type-body mx-auto mt-4 max-w-[52ch] text-fg-muted">
              Every skill is free while SloplessUI is in preview. Pro and Team
              features arrive later, and you will never pay for something that
              is not built yet.
            </p>
          </header>

          <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </ul>

          <section aria-labelledby="always-title" className="mt-20 lg:mt-28">
            <h2 id="always-title" className="type-section text-fg-strong">
              In every plan
            </h2>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line-subtle bg-line-subtle sm:grid-cols-2 lg:grid-cols-4">
              {always.map(({ icon: Icon, title, text }) => (
                <li key={title} className="bg-canvas p-5">
                  <Icon
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-5 text-fg-muted"
                  />
                  <p className="mt-4 text-[15px] font-semibold tracking-[-0.02em] text-fg-strong">
                    {title}
                  </p>
                  <p className="mt-1 text-sm leading-[1.6] text-fg-muted">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="faq-title"
            className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <h2 id="faq-title" className="type-section text-fg-strong">
                Questions about pricing
              </h2>
              <p className="type-body mt-3 max-w-[36ch] text-fg-muted">
                Something else? See the{" "}
                <Link
                  href="/docs/faq"
                  className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg"
                >
                  FAQ
                </Link>{" "}
                or the{" "}
                <Link
                  href="/docs/status"
                  className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg"
                >
                  project status
                </Link>
                .
              </p>
            </div>
            <div className="border-t border-line-subtle lg:col-span-8">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group border-b border-line-subtle"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[15px] font-medium text-fg transition-colors hover:text-fg-strong [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown
                      aria-hidden
                      strokeWidth={1.5}
                      className="size-4 shrink-0 text-fg-muted transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="type-body -mt-1 max-w-[62ch] pb-5 text-fg-muted">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
