import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";
import { layers } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Skills",
  description: "Every SloplessUI skill, grouped by layer, with its current status.",
};

export default function SkillsPage() {
  return (
    <PageShell
      title="Skills"
      description="The catalog, grouped by layer. Skills marked planned are not written yet."
    >
      <div className="grid gap-16">
        {layers.map((layer) => (
          <section key={layer.code} className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="type-h3 text-fg-strong">
                <span className="mr-3 font-mono text-sm font-medium tracking-normal text-brand">
                  {layer.code}
                </span>
                {layer.name}
              </h2>
              <p className="mt-2 text-[15px] text-fg-muted">{layer.summary}</p>
            </div>
            <ul className="border-t border-line-subtle lg:col-span-8">
              {layer.skills.map((skill) => (
                <li
                  key={skill.id}
                  className="flex items-start justify-between gap-6 border-b border-line-subtle py-4"
                >
                  <div>
                    <h3 className="font-medium text-fg">{skill.name}</h3>
                    <p className="mt-1 text-sm leading-6 text-fg-muted">{skill.description}</p>
                  </div>
                  <Badge tone={skill.status === "available" ? "success" : "neutral"}>
                    {skill.status === "available" ? "Available" : "Planned"}
                  </Badge>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
