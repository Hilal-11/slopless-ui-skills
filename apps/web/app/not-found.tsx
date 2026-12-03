import { SiteFrame } from "@/components/site/site-frame";
import { PageShell } from "@/components/site/page-shell";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <SiteFrame>
      <PageShell
      title="Page not found"
      description="The link may be old, or the page may not exist yet."
    >
      <ButtonLink href="/">Back to home</ButtonLink>
    </PageShell>
    </SiteFrame>
  );
}
