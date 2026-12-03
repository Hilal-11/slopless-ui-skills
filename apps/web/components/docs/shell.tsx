"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import Link from "next/link";
import type * as PageTree from "fumadocs-core/page-tree";
import { useSidebar } from "fumadocs-ui/components/sidebar/base";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { SidebarProvider, SidebarTrigger } from "fumadocs-ui/layouts/docs/slots/sidebar";
import { useFooterItems } from "fumadocs-ui/utils/use-footer-items";
import { ArrowLeft, ArrowRight, Menu, Search } from "lucide-react";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { DocsSidebar } from "@/components/docs/sidebar";
import { Logo } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const iconButton =
  "inline-flex size-10 items-center justify-center rounded-md text-fg-muted transition-colors duration-200 hover:bg-surface-3 hover:text-fg active:scale-[0.98]";

const headerLinks = [
  { href: "/skills", label: "Skills" },
  { href: "/presets", label: "Presets" },
  { href: "/changelog", label: "Changelog" },
  { href: site.github, label: "GitHub" },
];

function DocsHeader() {
  const { setOpenSearch } = useSearchContext();
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line-subtle bg-canvas/80 pr-2 pl-4 backdrop-blur-md [grid-area:header] md:pr-4 md:pl-6">
      <Link href="/" aria-label={`${site.name} home`} className="flex rounded-sm">
        <Logo />
      </Link>
      <Link
        href="/docs"
        className="rounded-sm bg-surface-3 px-2 py-0.5 text-[13px] font-medium text-fg-muted transition-colors duration-200 hover:bg-surface-4 hover:text-fg"
      >
        Docs
      </Link>
      <nav aria-label="Site" className="ml-auto hidden items-center lg:flex">
        {headerLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-3 py-2 text-sm text-fg-muted transition-colors duration-200 hover:text-fg"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center max-lg:ml-auto">
        <button
          type="button"
          aria-label="Search documentation"
          onClick={() => setOpenSearch(true)}
          className={cn(iconButton, "md:hidden")}
        >
          <Search aria-hidden strokeWidth={1.5} className="size-5" />
        </button>
        <ThemeToggle />
        <SidebarTrigger className={cn(iconButton, "md:hidden")}>
          <Menu aria-hidden strokeWidth={1.5} className="size-5" />
        </SidebarTrigger>
      </div>
    </header>
  );
}

/** Grid that hosts the header, sidebar, article and table of contents. */
function DocsContainer({ className, style, ...props }: ComponentProps<"div">) {
  const { collapsed } = useSidebar();
  return (
    <div
      id="nd-docs-layout"
      data-sidebar-collapsed={collapsed}
      {...props}
      className={cn(
        "grid min-h-dvh overflow-x-clip transition-[--fd-sidebar-col] duration-200 ease-out",
        "[--fd-docs-height:100dvh] [--fd-header-height:0px] [--fd-sidebar-col:0px] [--fd-toc-popover-height:0px] [--fd-toc-width:0px]",
        "md:[--fd-sidebar-col:261px] md:data-[sidebar-collapsed=true]:[--fd-sidebar-col:61px]",
        className,
      )}
      style={
        {
          gridTemplate: `"header header header" auto "sidebar toc-popover toc" auto "sidebar main toc" 1fr / var(--fd-sidebar-col) minmax(0, 1fr) var(--fd-toc-width)`,
          "--fd-docs-row-1": "56px",
          "--fd-docs-row-2": "56px",
          "--fd-docs-row-3": "calc(56px + var(--fd-toc-popover-height))",
          ...style,
        } as CSSProperties
      }
    />
  );
}

export function DocsShell({ tree, children }: { tree: PageTree.Root; children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <DocsLayout
        tree={tree}
        tabs={false}
        slots={{
          header: DocsHeader,
          container: DocsContainer,
          sidebar: {
            provider: SidebarProvider,
            root: DocsSidebar,
            trigger: SidebarTrigger,
            useSidebar,
          },
        }}
      >
        {children}
      </DocsLayout>
    </MotionConfig>
  );
}

export function DocsPager() {
  const items = useFooterItems();
  const pathname = usePathname();
  const index = items.findIndex((item) => item.url === pathname);
  if (index === -1) return null;
  const links = [
    { item: items[index - 1], label: "Previous", back: true },
    { item: items[index + 1], label: "Next", back: false },
  ];

  return (
    <nav aria-label="Pagination" className="mt-12 grid gap-4 sm:grid-cols-2">
      {links.map(({ item, label, back }) =>
        item ? (
          <Link
            key={label}
            href={item.url}
            className={cn(
              "group flex items-center gap-4 rounded-xl border border-line-subtle bg-surface-1 p-5 transition-colors duration-200 hover:border-line-strong hover:bg-surface-2 active:scale-[0.99]",
              !back && "flex-row-reverse text-right sm:col-start-2",
            )}
          >
            {back ? (
              <ArrowLeft
                aria-hidden
                strokeWidth={1.5}
                className="size-5 shrink-0 text-fg-muted transition-transform duration-200 ease-out group-hover:-translate-x-0.5"
              />
            ) : (
              <ArrowRight
                aria-hidden
                strokeWidth={1.5}
                className="size-5 shrink-0 text-fg-muted transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              />
            )}
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] text-fg-muted">{label}</span>
              <span className="mt-0.5 block font-medium text-fg">{item.name}</span>
            </span>
          </Link>
        ) : null,
      )}
    </nav>
  );
}
