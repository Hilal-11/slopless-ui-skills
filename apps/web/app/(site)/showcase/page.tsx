import type { Metadata } from "next";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Breadcrumb, PageBackdrop, PageHead } from "@/components/styles/page-hero";
import { ShowcaseBrowser } from "@/components/styles/showcase-browser";
import { ButtonLink } from "@/components/ui/button";
import { showcase, styles } from "@/lib/styles/catalog";
import { previewFontVariables } from "@/lib/styles/fonts";
import { exampleKinds } from "@/lib/styles/types";

export const metadata: Metadata = {
  title: "Showcase",
  description:
    "Landing pages, dashboards, stores, articles and apps, each drawn in a SloplessUI style, so you can see a style at work before you install it.",
};

export default function ShowcasePage() {
  return (
    <div className={`relative isolate ${previewFontVariables}`}>
      <SmoothScroll />
      <PageBackdrop variant="pixels" />
      <div className="container-page pt-10 pb-24 lg:pt-14 lg:pb-36">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Showcase" }]} />
        <PageHead
          title="Showcase"
          description="See how a style handles a landing page, a dashboard, a store or a chat app before you pick it. Product names and figures are made up."
          actions={
            <>
              <ButtonLink href="/skills" arrow>
                Browse skills
              </ButtonLink>
              <ButtonLink href="/docs/quickstart" variant="secondary" size="sm">
                Quickstart
              </ButtonLink>
            </>
          }
        />
        <p className="mt-10 font-mono text-xs text-fg-subtle">
          {showcase.length} screens · {styles.length} styles · {exampleKinds.length} kinds of product
        </p>

        <div className="mt-6">
          <ShowcaseBrowser />
        </div>
      </div>
    </div>
  );
}
