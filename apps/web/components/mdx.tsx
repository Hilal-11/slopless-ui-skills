import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { CodePre } from "@/components/docs/code";
import {
  SkillCatalog,
  StyleInstall,
  StyleOverview,
  StylePreview,
  StyleRules,
  StyleTokens,
  StyleUsage,
} from "@/components/docs/style-skill";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { File, Files, Folder } from "fumadocs-ui/components/files";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { TypeTable } from "fumadocs-ui/components/type-table";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { ArrowUpRight, icons, Info, TriangleAlert } from "lucide-react";
import type { MDXComponents } from "mdx/types";
import { cn } from "@/lib/utils";

function Cards({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("not-prose my-5 grid gap-3 sm:grid-cols-2", className)}>{children}</div>
  );
}

function Card({
  title,
  href,
  icon,
  children,
}: {
  title: string;
  href: string;
  icon?: keyof typeof icons;
  children?: ReactNode;
}) {
  const Icon = icon ? icons[icon] : undefined;
  return (
    <Link
      href={href}
      className="group flex gap-3 rounded-md border border-line-strong bg-surface-1 p-4 transition-colors duration-150 hover:bg-surface-2"
    >
      {Icon ? (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-surface-3 text-fg-muted transition-colors duration-200 group-hover:bg-surface-4 group-hover:text-fg">
          <Icon
            aria-hidden
            strokeWidth={1.5}
            className="size-5"
          />
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-3 text-sm font-medium text-fg">
          {title}
          <ArrowUpRight
            aria-hidden
            strokeWidth={1.5}
            className="size-4 shrink-0 -translate-x-1 translate-y-1 text-fg-muted opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover:translate-0 group-hover:opacity-100 group-focus-visible:translate-0 group-focus-visible:opacity-100"
          />
        </span>
        {children ? (
          <span className="mt-0.5 block text-[13px] leading-5 text-fg-muted [&_p]:m-0">{children}</span>
        ) : null}
      </span>
    </Link>
  );
}

export function Callout({
  title,
  type = "info",
  children,
}: {
  title?: string;
  type?: "info" | "warn";
  children: ReactNode;
}) {
  const Icon = type === "warn" ? TriangleAlert : Info;
  return (
    <div role="note" className="docs-callout">
      <Icon
        aria-hidden
        strokeWidth={1.5}
        className={cn("mt-1 size-4 shrink-0", type === "warn" ? "text-warning" : "text-fg-muted")}
      />
      <div className="min-w-0 flex-1 [&_p]:m-0">
        {title ? <p className="font-medium text-fg">{title}</p> : null}
        {children}
      </div>
    </div>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Accordion,
    Accordions,
    Callout,
    pre: CodePre,
    Card,
    Cards,
    File,
    Files,
    Folder,
    SkillCatalog,
    Step,
    Steps,
    StyleInstall,
    StyleOverview,
    StylePreview,
    StyleRules,
    StyleTokens,
    StyleUsage,
    Tab,
    Tabs,
    TypeTable,
    kbd: (props: ComponentProps<"kbd">) => (
      <kbd
        {...props}
        className="rounded-sm border border-line bg-surface-3 px-1.5 py-0.5 font-mono text-[11px] font-normal text-fg-muted shadow-none"
      />
    ),
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
