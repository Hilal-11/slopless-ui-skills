import type { Metadata } from "next";
import { Callout, PageShell } from "@/components/site/page-shell";

export const metadata: Metadata = { title: "Privacy", description: "How this site will handle your data." };

export default function PrivacyPage() {
  return (
    <PageShell title="Privacy" description="How this site will handle your data.">
      <Callout>This page is a placeholder. The final text will be published before launch.</Callout>
    </PageShell>
  );
}
