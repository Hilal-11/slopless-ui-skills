import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Log in",
  description: "SloplessUI accounts are planned. You do not need one today.",
};

export default function LoginPage() {
  return (
    <PageShell
      title="Log in"
      description="Accounts are not ready yet. You do not need one to use SloplessUI today."
    >
      <ButtonLink href="/docs/quickstart" arrow>
        Open the quickstart
      </ButtonLink>
    </PageShell>
  );
}
