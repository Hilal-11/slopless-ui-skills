import type { Metadata } from "next";
import { Breadcrumb, PageBackdrop, PageHead } from "@/components/site/page-hero";
import { SkillsList } from "@/components/skills/skills-list";
import { ButtonLink } from "@/components/ui/button";
import { skills } from "@/lib/skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "Design skills your AI coding agent reads while it builds UI.",
};

export default function SkillsPage() {
  const available = skills.filter((skill) => skill.status === "available").length;
  return (
    <div className="relative isolate">
      <PageBackdrop variant="blocks" />
      <div className="container-page pt-10 pb-24 lg:pt-14 lg:pb-36">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Skills" }]} />
        <PageHead
          title="Skills"
          description={`Design skills your agent reads while it builds UI. ${available} ${available === 1 ? "is" : "are"} available today; the others are coming soon.`}
          actions={
            <>
              <ButtonLink href="/docs/installation" arrow>
                Get started
              </ButtonLink>
              <ButtonLink href="/docs/skills" variant="secondary" size="sm">
                Skills docs
              </ButtonLink>
            </>
          }
        />
        <div className="mt-12">
          <SkillsList />
        </div>
      </div>
    </div>
  );
}
