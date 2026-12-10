import { InstallTabs } from "@/components/site/install-tabs";
import { TabsList, TabsPanel, TabsRoot, TabsTab } from "@/components/site/tabs";
import { CopyButton } from "@/components/ui/copy-button";

const tab =
  "relative inline-flex h-10 items-center px-2 text-sm font-medium text-fg-muted -outline-offset-2 transition-colors duration-[120ms] after:absolute after:inset-x-2 after:bottom-0 after:h-px after:bg-fg-strong after:opacity-0 after:transition-opacity hover:text-fg aria-selected:text-fg-strong aria-selected:after:opacity-100";

/** Install one skill: the CLI for each package manager, or the copy-by-hand steps. */
export function SkillInstall({ id }: { id: string }) {
  const byHand = [
    "git clone https://github.com/Hilal-11/slopless-ui-skills.git",
    "mkdir -p .claude/skills",
    `cp -r ../slopless-ui-skills/.claude/skills/${id} .claude/skills/`,
  ].join("\n");

  return (
    <TabsRoot defaultValue="cli" className="rounded-lg border border-line-subtle bg-surface-1">
      <TabsList aria-label="Install method" className="flex gap-1 px-3">
        <TabsTab value="cli" className={tab}>
          CLI
        </TabsTab>
        <TabsTab value="hand" className={tab}>
          By hand
        </TabsTab>
      </TabsList>
      <TabsPanel value="cli" className="border-t border-line-subtle p-4 -outline-offset-2">
        <InstallTabs args={`sloplessui add ${id}`} />
        <p className="mt-3 text-[13px] leading-5 text-fg-muted">
          Run <code className="rounded-sm bg-surface-3 px-1 py-px font-mono text-xs text-fg">npx sloplessui init</code> first if
          your project has no <code className="rounded-sm bg-surface-3 px-1 py-px font-mono text-xs text-fg">.claude/skills</code>{" "}
          folder. The CLI is not on npm yet; until it is, use <span className="font-medium text-fg">By hand</span>.
        </p>
      </TabsPanel>
      <TabsPanel value="hand" className="border-t border-line-subtle p-4 -outline-offset-2">
        <div className="flex items-start gap-3 rounded-md border border-line-strong bg-surface-1 py-2.5 pr-2 pl-4">
          <pre className="min-w-0 flex-1 overflow-x-auto py-1.5 font-mono text-[13px] leading-6 font-medium text-fg [scrollbar-width:none]">
            {byHand}
          </pre>
          <CopyButton value={byHand} />
        </div>
        <p className="mt-3 text-[13px] leading-5 text-fg-muted">
          Run it from your project folder. On Windows, use <code className="font-mono text-xs text-fg">Copy-Item -Recurse</code>.
          You can leave out the skill&apos;s <code className="font-mono text-xs text-fg">evals/</code> folder.
        </p>
      </TabsPanel>
    </TabsRoot>
  );
}
