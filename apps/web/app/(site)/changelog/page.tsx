import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";

export const metadata: Metadata = {
  title: "Changelog",
  description: "What changed in SloplessUI.",
};

const entries = [
  {
    date: "2026-12-03",
    label: "December 3, 2026",
    title: "Devtool Noir preset",
    text: "The first preset is written: tokens, components, page layouts, motion and mobile guidance. This website follows it.",
  },
];

export default function ChangelogPage() {
  return (
    <PageShell title="Changelog" description="What changed, newest first.">
      <ol className="border-t border-line-subtle">
        {entries.map((entry) => (
          <li
            key={entry.title}
            className="grid gap-3 border-b border-line-subtle py-8 lg:grid-cols-12"
          >
            <time
              dateTime={entry.date}
              className="font-mono text-[13px] leading-7 text-fg-muted lg:col-span-3"
            >
              {entry.label}
            </time>
            <div className="lg:col-span-9">
              <h2 className="type-h3 text-fg-strong">{entry.title}</h2>
              <p className="mt-3 max-w-[60ch] leading-relaxed text-fg-muted">{entry.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
