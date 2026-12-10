import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DocsBody,
  DocsPage,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { PromoStack } from "@/components/docs/promo-stack";
import { DocsBreadcrumb, DocsPager } from "@/components/docs/shell";
import { Callout, getMDXComponents } from "@/components/mdx";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";
import { source } from "@/lib/source";

const sectionHomes = ["/docs/skills"];

// Every page is prerendered, so navigation waits for the real page instead of a placeholder.
export const instant = false;

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;
  // The docs home and the first page of each section get the two-column top.
  const isSectionHome = page.slugs.length === 0 || sectionHomes.includes(page.url);

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      tableOfContent={{ style: "normal", single: true, list: { thumbBox: false }, footer: <PromoStack /> }}
      tableOfContentPopover={{ style: "normal" }}
      breadcrumb={{ includeSeparator: true, includePage: true }}
      slots={{ breadcrumb: DocsBreadcrumb, footer: DocsPager }}
      className="docs-article docs-enter"
    >
      <header className="docs-head" data-hero={isSectionHome || undefined}>
        <h1>{page.data.title}</h1>
        <div className="docs-actions">
          <MarkdownCopyButton markdownUrl={`${page.url}.md`}>Copy page</MarkdownCopyButton>
          <ViewOptionsPopover
            aria-label="More page options"
            markdownUrl={`${page.url}.md`}
            githubUrl={`${site.github}/blob/main/apps/web/content/docs/${page.path}`}
          >
            <span className="sr-only">More page options</span>
          </ViewOptionsPopover>
        </div>
        {page.data.description ? <p>{page.data.description}</p> : null}
        {page.slugs.length === 0 ? (
          <ButtonLink href="/docs/installation" arrow className="docs-cta">
            Get started
          </ButtonLink>
        ) : null}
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
