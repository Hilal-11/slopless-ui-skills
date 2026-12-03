import type { Metadata } from "next";
import { PageShell, Prose } from "@/components/site/page-shell";

export const metadata: Metadata = { title: "About", description: "Why SloplessUI exists." };

export default function AboutPage() {
  return (
    <PageShell
      title="About"
      description="AI agents can build almost any interface. They rarely make it look considered."
    >
      <Prose>
        <p>
          Most people can tell when a screen looks generic. Far fewer can explain how to fix it, and
          nobody should need design vocabulary to write a good prompt.
        </p>
        <p>
          SloplessUI turns design knowledge into skills that coding agents read while they work. The
          rules cover web and mobile, and each project keeps its own identity.
        </p>
      </Prose>
    </PageShell>
  );
}
