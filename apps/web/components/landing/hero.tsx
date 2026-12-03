import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Compare } from "@/components/landing/compare";
import { agents } from "@/lib/site";

export function Hero() {
  return (
    <section className="container-page pt-12 pb-20 md:pt-20 lg:pb-28">
      <Link
        href="/changelog"
        className="group inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-surface-2 p-1 pr-3 text-[13px] text-fg-muted transition-colors duration-[120ms] hover:border-line-strong hover:text-fg active:scale-[0.98]"
      >
        <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-surface-4 px-2.5 text-xs font-medium text-fg">
          <span aria-hidden className="size-1.5 rounded-full bg-brand" />
          Preview
        </span>
        The first preset is written
        <ArrowRight
          aria-hidden
          strokeWidth={1.5}
          className="size-3.5 transition-transform duration-[120ms] group-hover:translate-x-0.5"
        />
      </Link>

      <h1 className="type-display mt-8 text-balance text-fg-strong">
        <span className="text-fg-subtle">Your AI writes code.</span>{" "}
        <br className="hidden md:block" />
        We make it look designed.
      </h1>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <p className="type-lead max-w-[52ch] text-fg-muted">
          Design skills your coding agent loads while it builds. You describe the feature. It
          handles the spacing, type, color and states, on web and mobile.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/docs" size="lg" arrow>
            Get started
          </ButtonLink>
          <ButtonLink href="/skills" size="lg" variant="secondary">
            Browse skills
          </ButtonLink>
        </div>
      </div>

      <div className="mt-14 lg:mt-16">
        <Compare />
      </div>
    </section>
  );
}

export function Agents() {
  return (
    <section aria-label="Planned agent support" className="border-y border-line-subtle">
      <div className="container-page flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-sm text-fg-muted">Designed for the agent you already use</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3 font-display text-lg font-semibold tracking-[-0.02em] text-fg-muted">
          {agents.map((agent) => (
            <li key={agent}>{agent}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
