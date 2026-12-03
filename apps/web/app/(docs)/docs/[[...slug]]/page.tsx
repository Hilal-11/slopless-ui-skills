import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DocsBody,
  DocsPage,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { DocsPager } from "@/components/docs/shell";
import { Callout, getMDXComponents } from "@/components/mdx";
import { site } from "@/lib/site";
import { source } from "@/lib/source";

// Every page is prerendered, so navigation waits for the real page instead of a placeholder.
export const instant = false;

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      tableOfContent={{ style: "clerk" }}
      breadcrumb={{ includeSeparator: true }}
      slots={{ footer: DocsPager }}
      className="docs-enter max-w-[848px] pb-24 xl:pt-12"
    >
      <header className="border-b border-line-subtle pb-6">
        <div className="grid gap-x-6 gap-y-4 md:grid-cols-[1fr_auto]">
          <h1 className="font-display text-[2rem] leading-tight font-semibold tracking-[-0.03em] text-fg-strong md:text-[2.5rem]">
            {page.data.title}
          </h1>
          <div className="docs-actions flex items-center gap-2 max-md:order-last md:pt-1.5">
            <MarkdownCopyButton markdownUrl={`${page.url}.md`} />
            <ViewOptionsPopover
              markdownUrl={`${page.url}.md`}
              githubUrl={`${site.github}/blob/main/apps/web/content/docs/${page.path}`}
            />
          </div>
          {page.data.description ? (
            <p className="max-w-[60ch] text-lg leading-relaxed text-pretty text-fg-muted md:col-span-2">
              {page.data.description}
            </p>
          ) : null}
        </div>
      </header>
      <DocsBody className="docs-prose">
        {page.data.status === "planned" ? (
          <Callout title="Planned">
            This is not available yet. The page describes how it is designed to work.
          </Callout>
        ) : null}
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/docs/[[...slug]]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();
  return { title: `${page.data.title} - Docs`, description: page.data.description };
}
