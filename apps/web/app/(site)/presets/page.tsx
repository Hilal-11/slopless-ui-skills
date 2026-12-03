import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";
import { layers } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Presets",
  description: "Visual directions for your project, packaged as tokens and rules.",
};

export default function PresetsPage() {
  const presets = layers.find((layer) => layer.name === "Presets")?.skills ?? [];
  return (
    <PageShell
      title="Presets"
      description="A preset sets the visual direction of a project. Start from one, then replace the accent, fonts and radius with your own."
    >
      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {presets.map((preset) => (
          <li
            key={preset.id}
            className="flex min-h-44 flex-col justify-between gap-8 rounded-xl border border-line-subtle bg-surface-1 p-6 md:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[13px] text-fg-muted">{preset.id}</span>
              <Badge tone={preset.status === "available" ? "success" : "neutral"}>
                {preset.status === "available" ? "Available" : "Planned"}
              </Badge>
            </div>
            <div>
              <h2 className="type-h3 text-fg-strong">{preset.name}</h2>
              <p className="mt-2 text-[15px] leading-6 text-fg-muted">{preset.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
