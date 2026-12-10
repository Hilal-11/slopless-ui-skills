import type { Metadata } from "next";
import { ShowcaseWall } from "@/components/skills/showcase-wall";
import { PageBackdrop } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Showcase",
  description: "Real, live screens built with SloplessUI skills.",
};

export default function ShowcasePage() {
  return (
    <div className="relative isolate">
      <PageBackdrop variant="pixels" />
      <div className="px-3 pt-4 pb-24 sm:px-4 lg:px-6 lg:pb-32">
        <ShowcaseWall />
      </div>
    </div>
  );
}
