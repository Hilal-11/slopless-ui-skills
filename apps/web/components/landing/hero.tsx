import { ButtonLink } from "@/components/ui/button";
import { AgentPill, type PillAgent } from "@/components/landing/agent-pill";
import { HeroPattern } from "@/components/landing/hero-pattern";
import { logos } from "@/components/landing/logos";
import { Showcase } from "@/components/landing/showcase";
import { SparkleField } from "@/components/landing/sparkle-field";

const guides: Omit<PillAgent, "path">[] = [
  { name: "Claude Code", note: "Reads skills directly", href: "claude-code", color: "#d97757" },
  { name: "Codex", note: "Uses AGENTS.md", href: "codex" },
  { name: "Cursor", note: "One project rule", href: "cursor" },
  { name: "GitHub Copilot", note: "One instructions file", href: "copilot" },
  { name: "Gemini CLI", note: "Uses GEMINI.md", href: "gemini-cli", color: "#4285f4" },
  { name: "Windsurf", note: "One workspace rule", href: "windsurf" },
  { name: "Cline", note: "One rule file", href: "cline" },
];

const pillAgents: PillAgent[] = guides.map((guide) => ({
  ...guide,
  href: `/docs/guides/agents/${guide.href}`,
  path: logos.find((logo) => logo.name === guide.name)?.path ?? "",
}));

export function Hero() {
  return (
    <section className="relative isolate">
      <HeroPattern />
      <div className="container-page pt-12 pb-14 md:pt-16 lg:pb-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,22rem)] lg:items-end lg:gap-12">
          <div>
            <AgentPill agents={pillAgents} />
            <h1 className="type-hero mt-6 text-balance text-fg-strong">
              <span className="text-fg-subtle">Your AI writes code.</span>{" "}
              <br className="hidden md:block" />
              We make it look designed.
            </h1>
          </div>
          <div className="lg:pb-1">
            <p className="max-w-[52ch] text-base leading-7 tracking-[-0.01em] text-pretty text-fg-muted">
              Design skills your coding agent loads while it builds. You describe the feature. It
              handles spacing, type, color and states.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/docs" size="lg" arrow>
                Get started
              </ButtonLink>
              <ButtonLink href="/skills" size="lg" variant="secondary">
                Browse skills
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
      <Showcase />
    </section>
  );
}

export function Agents() {
  return (
    <section aria-label="Supported tools" className="relative z-10 -mt-32 md:-mt-40">
      {/* The hero runs behind this strip, under a layer of fog. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent to-canvas to-45% mask-t-from-60% mask-t-to-100% backdrop-blur-md"
      />
      <div className="container-page relative pt-40 md:pt-52">
        <div className="relative mx-auto max-w-[1280px]">
          <SparkleField />
          <div className="marquee relative overflow-hidden mask-x-from-65% mask-x-to-100% pt-20 pb-8 md:pt-24">
            <div className="marquee-track flex w-max py-2">
              {[0, 1, 2].map((copy) => (
                <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0">
                  {logos.map(({ name, path }) => (
                    <li key={name} title={name} className="px-3 md:px-5">
                      <span className="flex size-14 items-center justify-center rounded-[16px] border border-line bg-linear-to-b from-surface-4 to-surface-2 text-fg shadow-highlight transition-[color,border-color,translate] duration-200 ease-out hover:-translate-y-0.5 hover:border-line-strong hover:text-fg-strong md:size-[72px] md:rounded-[20px]">
                        <svg
                          role="img"
                          aria-label={name}
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="size-7 md:size-9"
                        >
                          <path d={path} />
                        </svg>
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
