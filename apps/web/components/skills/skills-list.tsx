"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EcosystemTabs } from "@/components/skills/ecosystem-tabs";
import { Badge } from "@/components/ui/badge";
import { ecosystems, skillHref, skills, type Ecosystem } from "@/lib/skills";

export function SkillsList() {
  const [ecosystem, setEcosystem] = useState<Ecosystem>("web");
  const visible = skills.filter((skill) => skill.ecosystems.includes(ecosystem));
  const counts = Object.fromEntries(
    ecosystems.map((entry) => [entry.id, skills.filter((skill) => skill.ecosystems.includes(entry.id)).length]),
  );

  return (
    <div>
      <EcosystemTabs value={ecosystem} onChange={setEcosystem} counts={counts} />
      <ul className="grid gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((skill, index) => (
          <li key={skill.id}>
            <Link
              href={skillHref(skill)}
              className="reveal group flex h-full flex-col overflow-hidden rounded-xl border border-line-subtle bg-surface-1 transition-colors duration-200 hover:border-line hover:bg-surface-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line-subtle bg-surface-2 px-5 pt-5">
                {skill.preview ? (
                  <Image
                    src={skill.preview.src}
                    width={skill.preview.width}
                    height={skill.preview.height}
                    alt={skill.preview.alt}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    priority={index < 3}
                    className="h-auto w-full rounded-t-lg shadow-[0_0_0_1px_var(--line),0_24px_48px_-24px_rgb(0_0_0/0.45)] transition-transform duration-500 ease-out group-hover:-translate-y-1"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(var(--line)_1px,transparent_1px)] [background-size:12px_12px]">
                    <span className="grid justify-items-center gap-2">
                      <span className="text-xl font-semibold tracking-[-0.03em] text-fg-subtle">{skill.name}</span>
                      <span className="rounded-full border border-line bg-surface-1 px-2.5 py-0.5 text-[11px] font-medium text-fg-muted">
                        Preview when it ships
                      </span>
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-base font-semibold tracking-[-0.02em] text-fg-strong">{skill.id}</h2>
                    <span className="mt-0.5 block truncate text-[13px] text-fg-muted">{skill.name}</span>
                  </div>
                  <Badge tone={skill.status === "available" ? "success" : "neutral"}>
                    {skill.status === "available" ? "Available" : "Soon"}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-[1.6] text-fg-muted">{skill.description}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span className="flex gap-1.5">
                    {skill.ecosystems.map((id) => (
                      <span key={id} className="rounded-full border border-line px-2 py-0.5 text-[11px] font-medium text-fg-muted">
                        {ecosystems.find((entry) => entry.id === id)?.label}
                      </span>
                    ))}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[13px] font-medium text-fg-muted transition-colors group-hover:text-fg">
                    Docs
                    <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
