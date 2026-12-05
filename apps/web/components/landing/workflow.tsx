import { SetupTerminal } from "@/components/landing/setup-terminal";
import { ButtonLink } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Pattern } from "@/components/ui/pattern";
import { styles } from "@/lib/styles/catalog";

export function Workflow() {
  return (
    <section aria-label="Setup" className="container-page pb-20 lg:pb-36">
      <div className="rounded-2xl bg-surface-1 p-6 md:p-12 lg:p-16">
        <SetupTerminal />
      </div>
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
          Pick one of {styles.length} style skills, set your brand once, and every screen your agent writes follows the
          same rules.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/docs/quickstart" size="lg" arrow>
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
            <span style={{ color: "var(--syntax-command)" }}>npx</span>{" "}
            <span style={{ color: "var(--syntax-argument)" }}>sloplessui init</span>
          </code>
          <CopyButton value="npx sloplessui init" />
        </div>
        <p className="mt-4 text-[13px] text-fg-subtle">
          Free and open source. The CLI is on the way; today you copy one folder.
        </p>
      </div>
    </section>
  );
}
