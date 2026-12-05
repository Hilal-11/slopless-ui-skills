import { TabsList, TabsPanel, TabsRoot, TabsTab } from "@/components/styles/tabs";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

const managers = [
  { id: "npm", run: "npx" },
  { id: "pnpm", run: "pnpm dlx" },
  { id: "yarn", run: "yarn dlx" },
  { id: "bun", run: "bunx" },
] as const;

/** Colours a shell command like the docs code blocks: the program, then its arguments and flags. */
function Command({ value }: { value: string }) {
  const [program, ...rest] = value.split(" ");
  return (
    <code className="font-mono text-[13px] leading-5 font-medium whitespace-pre">
      <span style={{ color: "var(--syntax-command)" }}>{program}</span>
      {rest.map((word, i) => (
        <span key={i} style={{ color: word.startsWith("-") ? "var(--syntax-flag)" : "var(--syntax-argument)" }}>
          {" "}
          {word}
        </span>
      ))}
    </code>
  );
}

/** The same command for npm, pnpm, yarn and bun, in the look of the docs package-install block. */
export function InstallTabs({ args, className }: { args: string; className?: string }) {
  return (
    <TabsRoot defaultValue="npm" className={cn("overflow-hidden rounded-md border border-line-strong bg-canvas", className)}>
      <TabsList aria-label="Package manager" className="flex gap-1 overflow-x-auto px-2">
        {managers.map((manager) => (
          <TabsTab
            key={manager.id}
            value={manager.id}
            className="relative inline-flex h-10 items-center px-2 text-sm font-medium text-fg-muted -outline-offset-2 transition-colors duration-[120ms] after:absolute after:inset-x-2 after:bottom-0 after:h-px after:bg-fg-strong after:opacity-0 after:transition-opacity hover:text-fg aria-selected:text-fg-strong aria-selected:after:opacity-100"
          >
            {manager.id}
          </TabsTab>
        ))}
      </TabsList>
      {managers.map((manager) => {
        const command = `${manager.run} ${args}`;
        return (
          <TabsPanel
            key={manager.id}
            value={manager.id}
            className="flex items-center gap-3 border-t border-line-strong bg-surface-1 py-2.5 pr-2 pl-4 -outline-offset-2"
          >
            <div className="min-w-0 flex-1 overflow-x-auto py-1.5 [scrollbar-width:none]">
              <Command value={command} />
            </div>
            <CopyButton value={command} />
          </TabsPanel>
        );
      })}
    </TabsRoot>
  );
}
