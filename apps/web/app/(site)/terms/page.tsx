import type { Metadata } from "next";
import { Callout, PageShell } from "@/components/site/page-shell";

export const metadata: Metadata = { title: "Terms", description: "The terms for using SloplessUI." };

export default function TermsPage() {
  return (
    <PageShell title="Terms" description="The terms for using SloplessUI.">
      <Callout>This page is a placeholder. The final text will be published before launch.</Callout>
    </PageShell>
  );
}
