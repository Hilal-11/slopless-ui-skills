import type { ReactNode } from "react";
import { Check, FileCode2, FileText, Folder, FolderOpen, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// File names, rule numbers and the self-check come from .claude/skills/devtool-noir-agent-skill.

/** Depth, name, and what happened to it in this session. */
const tree = [
  [0, ".claude/skills", "open"],
  [1, "devtool-noir-agent-skill", "open"],
  [2, "SKILL.md", "read"],
  [2, "references", "open"],
  [3, "tokens.md", "read"],
  [3, "components.md", "read"],
  [3, "sections.md", ""],
  [3, "motion.md", ""],
  [3, "mobile.md", ""],
  [2, "examples", "folder"],
  [0, "app/billing", "open"],
  [1, "page.tsx", ""],
  [1, "plan-card.tsx", "edited"],
  [0, "components", "folder"],
  [0, "DESIGN.md", "read"],
] as const;

const reads = [
  ["SKILL.md", "24 hard rules"],
  ["references/tokens.md", "Spacing and surfaces"],
  ["references/components.md", "Buttons and cards"],
  ["DESIGN.md", "This project's values"],
] as const;

const findings = [
  ["Rule 5", "Purple to pink gradient"],
  ["Rule 12", "Drop shadow on a dark card"],
  ["Rule 20", "Emoji used as an icon"],
  ["Rule 21", "No loading state on the button"],
  ["Rule 22", "“Upgrade!” hides what happens"],
  ["Tokens", "13px is not on the 4px scale"],
] as const;

/** Old line number, new line number, sign, code. */
const diff = [
  [12, "", "-", '<div className="mt-5 rounded-2xl p-[13px] shadow-2xl">'],
  [13, "", "-", '  <h2 className="text-purple-500">Plan ✨</h2>'],
  ["", 12, "+", '<section className="rounded-xl border border-line-subtle p-6">'],
  ["", 13, "+", '  <h2 className="type-h3 text-fg-strong">Team plan</h2>'],
  [14, 14, " ", '  <p className="text-fg-muted">8 of 10 seats used</p>'],
  [15, "", "-", '  <button className="from-purple-500 to-pink-500">'],
  [16, "", "-", "    Upgrade!"],
  [17, "", "-", "  </button>"],
  ["", 15, "+", "  <Button pending={pending}>"],
  ["", 16, "+", "    Change plan"],
  ["", 17, "+", "  </Button>"],
  [18, "", "-", "</div>"],
  ["", 18, "+", "</section>"],
] as const;

const checks = [
  "No drop shadows",
  "Spacing on the 4px scale",
  "All button states",
  "Works at 375px wide",
  "Copy is concrete",
] as const;

const icon = { strokeWidth: 1.5, className: "size-4 shrink-0" } as const;

function Heading({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <p className="flex items-center justify-between gap-4 text-[13px] leading-5">
      <span className="font-medium text-fg">{children}</span>
      {note ? <span className="text-fg-muted">{note}</span> : null}
    </p>
  );
}

function Files() {
  return (
    <div className="hidden min-w-0 border-r border-line-subtle px-3 py-5 xl:block">
      <p className="px-2.5 text-xs font-medium text-fg-muted">Project</p>
      <div className="mt-3 text-[13px]">
        {tree.map(([depth, name, state]) => {
          const isFolder = state === "open" || state === "folder";
          const Icon = isFolder ? (state === "open" ? FolderOpen : Folder) : FileText;
          return (
            <p
              key={name}
              style={{ paddingLeft: 10 + depth * 14 }}
              className={cn(
                "flex h-8 items-center gap-2 rounded-sm pr-2.5",
                state === "edited" && "bg-fg-strong/[0.08]",
                state === "read" || state === "edited" ? "text-fg" : "text-fg-muted",
              )}
            >
              <Icon strokeWidth={1.5} className="size-4 shrink-0 text-fg-muted" />
              <span className="truncate">{name}</span>
              {state === "read" ? (
                <Check strokeWidth={1.75} className="ml-auto size-3.5 shrink-0 text-success" />
              ) : null}
              {state === "edited" ? (
                <span className="ml-auto font-mono text-xs text-warning">M</span>
              ) : null}
            </p>
          );
        })}
      </div>
    </div>
  );
}

function Session() {
  return (
    <div className="min-w-0 border-line-subtle p-5 text-sm md:p-6 lg:border-r">
      <p className="ml-auto w-fit max-w-[90%] rounded-lg bg-surface-4 px-4 py-2.5 leading-6 text-fg">
        Fix the plan card on the billing page
      </p>

      <p className="mt-5 leading-6 text-fg">
        I will read the design skill before I change any code.
      </p>
      <div className="mt-3 border-y border-line-subtle text-[13px]">
        {reads.map(([file, note]) => (
          <p
            key={file}
            className="flex h-9 items-center gap-2.5 border-b border-line-subtle last:border-0"
          >
            <Check strokeWidth={1.75} className="size-4 shrink-0 text-success" />
            <span className="truncate font-mono text-fg">{file}</span>
            <span className="ml-auto whitespace-nowrap text-fg-muted max-sm:hidden">{note}</span>
          </p>
        ))}
      </div>

      <div className="mt-6">
        <Heading note="plan-card.tsx">Found 6 problems</Heading>
        <div className="mt-2 text-[13px]">
          {findings.map(([rule, text]) => (
            <p
              key={rule}
              className="grid h-9 grid-cols-[56px_1fr_auto] items-center gap-3 border-b border-line-subtle"
            >
              <span className="font-mono text-xs text-fg-muted">{rule}</span>
              <span className="truncate text-fg">{text}</span>
              <span className="text-success">Fixed</span>
            </p>
          ))}
        </div>
      </div>

      <p className="mt-5 leading-6 text-fg">
        All six are fixed in one file. The card now uses the values from your DESIGN.md.
      </p>
    </div>
  );
}

function Diff() {
  return (
    <div>
      <div className="flex h-12 items-center gap-2 border-b border-line-subtle px-5 text-[13px] text-fg-muted">
        <FileCode2 {...icon} />
        <span className="truncate font-mono">app/billing/plan-card.tsx</span>
        <span className="ml-auto flex gap-2 font-mono text-xs tabular-nums">
          <span className="text-success">+6</span>
          <span className="text-danger">-6</span>
        </span>
      </div>
      <div className="py-2 font-mono text-[13px] leading-[26px]">
        {diff.map(([before, after, sign, line], i) => (
          <p
            key={i}
            className={cn(
              "grid grid-cols-[24px_24px_12px_1fr] gap-x-2 px-5",
              sign === "+" && "bg-success-soft text-fg",
              sign === "-" && "bg-danger-soft text-fg-muted",
              sign === " " && "text-fg-muted",
            )}
          >
            <span className="text-right text-xs leading-[26px] text-fg-muted tabular-nums">
              {before}
            </span>
            <span className="text-right text-xs leading-[26px] text-fg-muted tabular-nums">
              {after}
            </span>
            <span>{sign}</span>
            <span className="truncate whitespace-pre">{line}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

function Result() {
  return (
    <div className="grid grid-cols-[1fr_220px] border-t border-line-subtle">
      <div className="p-5">
        <Heading note="Preview">Result</Heading>
        <div className="mt-3 rounded-xl border border-line-subtle bg-surface-1 p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg leading-6 font-semibold tracking-[-0.02em] text-fg-strong">
                Team plan
              </p>
              <p className="mt-1 text-[13px] leading-5 text-fg-muted tabular-nums">
                8 of 10 seats used
              </p>
            </div>
            <div className="flex gap-2 text-[13px] font-medium">
              <span className="flex h-9 items-center rounded-full bg-fg-strong px-4 whitespace-nowrap text-canvas">
                Change plan
              </span>
              <span className="flex h-9 items-center gap-2 rounded-full bg-fg-strong px-4 whitespace-nowrap text-canvas opacity-60 max-2xl:hidden">
                <LoaderCircle strokeWidth={1.75} className="size-3.5" /> Changing
              </span>
            </div>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-4">
            <div className="h-full w-4/5 rounded-full bg-fg" />
          </div>
        </div>
      </div>
      <div className="border-l border-line-subtle p-5">
        <Heading>Self-check</Heading>
        <div className="mt-2 text-[13px]">
          {checks.map((check) => (
            <p key={check} className="flex h-7 items-center gap-2 text-fg-muted">
              <Check strokeWidth={1.75} className="size-3.5 shrink-0 text-success" />
              <span className="truncate">{check}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

/** A picture of one session: announced once, never focusable. */
export function AgentScreen() {
  return (
    <div
      role="img"
      aria-label="Example session: an agent reads the Devtool Noir skill, finds six problems in a plan card, fixes them and checks the result"
      className="h-full"
    >
      <div
        aria-hidden
        className="grid h-full bg-surface-1 text-left select-none lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:grid-cols-[236px_minmax(0,5fr)_minmax(0,7fr)]"
      >
        <Files />
        <Session />
        <div className="hidden min-w-0 bg-surface-2 lg:block">
          <Diff />
          <Result />
        </div>
      </div>
    </div>
  );
}
