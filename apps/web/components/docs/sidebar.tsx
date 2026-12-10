"use client";

import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import type * as PageTree from "fumadocs-core/page-tree";
import { useSidebar } from "fumadocs-ui/components/sidebar/base";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { useTreeContext } from "fumadocs-ui/contexts/tree";
import { ChevronRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { AccountMenu } from "@/components/docs/account-menu";
import { Logo } from "@/components/site/logo";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/** One look for every sidebar row: sections, pages and folders. */
function rowClass(active: boolean, className?: string) {
  return cn(
    "flex min-h-10 w-full items-center gap-2.5 rounded-sm px-2.5 text-left text-sm font-medium transition-colors duration-100 md:min-h-8",
    active
      ? "bg-fg-strong/[0.12] text-fg-strong"
      : "text-fg-muted hover:bg-fg-strong/[0.08] hover:text-fg-strong",
    className,
  );
}

type WithStatus = PageTree.Item & { status?: string };

function contains(folder: PageTree.Folder, url: string): boolean {
  if (folder.index?.url === url) return true;
  return folder.children.some((node) =>
    node.type === "page" ? node.url === url : node.type === "folder" && contains(node, url),
  );
}

function RowIcon({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-4 shrink-0 items-center justify-center [&_svg]:size-4 [&_svg]:stroke-2">
      {children}
    </span>
  );
}

function SearchButton() {
  const { setOpenSearch, hotKey } = useSearchContext();
  return (
    <button
      type="button"
      aria-label="Search documentation"
      onClick={() => setOpenSearch(true)}
      className={cn(
        "flex h-9 items-center rounded-full border border-line bg-surface-1 text-sm text-fg-muted transition-colors duration-100 hover:border-line-strong hover:text-fg",
        "w-full gap-2.5 pr-2 pl-3",
      )}
    >
      <Search
        aria-hidden
        strokeWidth={2}
        className="size-4 shrink-0"
      />
      <span className="flex-1 text-left">Search</span>
      <span aria-hidden className="flex gap-1">
        {hotKey.map((key, i) => (
          <kbd
            key={i}
            className="flex h-5 min-w-5 items-center justify-center rounded-sm border border-line bg-surface-3 px-1.5 font-mono text-[11px] text-fg-muted"
          >
            {key.display}
          </kbd>
        ))}
      </span>
    </button>
  );
}

interface RowProps {
  depth: number;
  onNavigate?: () => void;
}

function PageRow({ node, depth, onNavigate }: RowProps & { node: WithStatus }) {
  const active = usePathname() === node.url;
  return (
    <li>
      <Link
        href={node.url}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={rowClass(active)}
      >
        {depth === 0 ? <RowIcon>{node.icon}</RowIcon> : null}
        <span
          className={cn("min-w-0 flex-1 truncate", node.url.startsWith("/docs/skills/") && "text-[13px] tracking-[-0.01em]")}
          title={typeof node.name === "string" ? node.name : undefined}
        >
          {node.name}
        </span>
        {node.status === "planned" && depth === 0 ? (
          <span className="shrink-0 rounded-[5px] bg-surface-3 px-1.5 py-px text-[11px] font-medium text-fg-muted">Soon</span>
        ) : null}
      </Link>
    </li>
  );
}

function FolderRow({ node, depth, onNavigate }: RowProps & { node: PageTree.Folder }) {
  const pathname = usePathname();
  const hasActive = contains(node, pathname);
  const [open, setOpen] = useState(hasActive || node.defaultOpen === true);
  const [lastPath, setLastPath] = useState(pathname);
  const panelId = useId();

  // Reveal the folder when navigation lands inside it, without fighting manual toggles.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (hasActive && !open) setOpen(true);
  }

  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={rowClass(false, hasActive ? "text-fg-strong" : undefined)}
      >
        {depth === 0 ? <RowIcon>{node.icon}</RowIcon> : null}
        <span className="min-w-0 flex-1">{node.name}</span>
        <ChevronRight
          aria-hidden
          strokeWidth={2}
          className={cn("size-4 shrink-0 transition-transform duration-150", open && "rotate-90")}
        />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.16, ease }}
            className="overflow-hidden"
          >
            <ul className="ml-[17px] grid grid-cols-1 gap-px border-l border-line pt-px pl-2">
              <Nodes nodes={node.children} depth={depth + 1} onNavigate={onNavigate} />
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

function Nodes({ nodes, depth, onNavigate }: RowProps & { nodes: PageTree.Node[] }) {
  return nodes.map((node, i) => {
    if (node.type === "separator")
      return (
        <li
          key={node.$id ?? i}
          className="mt-2 border-t border-line-subtle px-2.5 pt-3 pb-1 text-xs font-medium text-fg-muted first:mt-0 first:border-0 first:pt-0"
        >
          {node.name}
        </li>
      );
    if (node.type === "folder")
      return <FolderRow key={node.$id ?? i} node={node} depth={depth} onNavigate={onNavigate} />;
    return <PageRow key={node.$id ?? node.url} node={node} depth={depth} onNavigate={onNavigate} />;
  });
}

function Tree({ onNavigate }: { onNavigate?: () => void }) {
  const { full } = useTreeContext();
  return (
    <nav aria-label="Documentation">
      <ul className="grid grid-cols-1 gap-px">
        <Nodes nodes={full.children} depth={0} onNavigate={onNavigate} />
      </ul>
    </nav>
  );
}

export function DocsSidebar() {
  const { open, setOpen, mode } = useSidebar();
  const close = () => setOpen(false);

  return (
    <>
      <aside
        id="nd-sidebar"
        className="sticky top-(--fd-docs-row-1) z-20 hidden h-[calc(var(--fd-docs-height)-var(--fd-docs-row-1))] border-r [grid-area:sidebar] md:block"
      >
        <div className="flex h-full w-[284px] flex-col">
          <div className="p-3 pb-1">
            <SearchButton />
          </div>
          <div className="docs-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain py-3 pr-1.5 pb-10 pl-3">
            <Tree />
          </div>
          <div className="border-t border-line-subtle p-3">
            <AccountMenu />
          </div>
        </div>
      </aside>

      <Dialog.Root open={open && mode === "drawer"} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Popup
            id="nd-sidebar-mobile"
            className="fixed inset-y-0 left-0 z-50 flex w-[86%] max-w-[340px] flex-col border-r bg-canvas transition-transform duration-300 ease-out data-ending-style:-translate-x-full data-starting-style:-translate-x-full"
          >
            <Dialog.Title className="sr-only">Documentation menu</Dialog.Title>
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-line-subtle pr-2 pl-4">
              <Logo />
              <Dialog.Close
                aria-label="Close menu"
                className="inline-flex size-10 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface-3 hover:text-fg active:scale-[0.98]"
              >
                <X aria-hidden strokeWidth={1.5} className="size-5" />
              </Dialog.Close>
            </div>
            <div className="docs-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain py-3 pr-1.5 pb-10 pl-3">
              <Tree onNavigate={close} />
            </div>
            <div className="border-t border-line-subtle p-3">
              <AccountMenu onNavigate={close} />
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
