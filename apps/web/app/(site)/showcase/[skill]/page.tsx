import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SkillGallery } from "@/components/docs/skill-gallery";
import { SkillInstall } from "@/components/skills/skill-install";
import { Breadcrumb, PageBackdrop } from "@/components/site/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { ecosystems, showcase, showcaseHref, skillById, skillHref, skills } from "@/lib/skills";

type Props = { params: Promise<{ skill: string }> };

const withScreens = () => skills.filter((skill) => showcase.some((item) => item.skill === skill.id));

export function generateStaticParams() {
  return withScreens().map((skill) => ({ skill: skill.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const skill = skillById((await params).skill);
  if (!skill) return {};
  return { title: `${skill.id} showcase`, description: skill.description };
}

export default async function SkillShowcasePage({ params }: Props) {
  const skill = skillById((await params).skill);
  const screens = skill ? showcase.filter((item) => item.skill === skill.id) : [];
  if (!skill || screens.length === 0) notFound();
  const details = skill.details;
  const others = withScreens().filter((other) => other.id !== skill.id);

  return (
    <div className="relative isolate">
      <PageBackdrop variant="pixels" />
      <div className="container-page pt-10 pb-24 lg:pt-14 lg:pb-36">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Showcase", href: "/showcase" }, { label: skill.id }]} />

        <header className="mt-7 grid gap-x-10 gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] md:items-start">
          <div className="min-w-0">
            <p className="text-sm font-medium text-fg-muted">{skill.name}</p>
            <h1 className="mt-1 text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.04em] break-words text-fg-strong">
              {skill.id}
            </h1>
          </div>
          <div className="grid gap-5 md:pt-1.5">
            <p className="type-body max-w-[30em] text-fg-muted">{skill.description}</p>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href={skillHref(skill)} arrow>
                Read the docs
              </ButtonLink>
              {details ? (
                <ButtonLink href={details.source.href} target="_blank" rel="noopener noreferrer" variant="secondary">
                  Visit {details.source.label}
                  <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4" />
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </header>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <section aria-labelledby="install">
            <h2 id="install" className="type-section text-fg-strong">
              Install
            </h2>
            <div className="mt-4">
              <SkillInstall id={skill.id} />
            </div>
          </section>

          {details ? (
            <section aria-labelledby="details">
              <h2 id="details" className="type-section text-fg-strong">
                Details
              </h2>
              <div className="mt-4 rounded-lg border border-line-subtle bg-surface-1">
                <dl className="divide-y divide-line-subtle text-sm">
                  {[
                    ["Version", details.version],
                    ["Platforms", skill.ecosystems.map((id) => ecosystems.find((entry) => entry.id === id)?.label).join(", ")],
                    ["Stack", details.stack],
                    ["Use it for", details.useFor],
                    ["Screens", `${screens.length} from ${details.source.label}`],
                  ].map(([term, value]) => (
                    <div key={term} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 px-4 py-3">
                      <dt className="text-fg-muted">{term}</dt>
                      <dd className="text-fg">{value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="grid gap-2.5 border-t border-line-subtle px-4 py-4">
                  {details.highlights.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-[1.55] text-fg-muted">
                      <Check aria-hidden strokeWidth={2} className="mt-0.5 size-4 shrink-0 text-fg" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}
        </div>

        <section aria-labelledby="screens" className="mt-16">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="screens" className="type-section text-fg-strong">
              Screens <span className="font-mono text-sm font-normal text-fg-subtle">{screens.length}</span>
            </h2>
            <p className="hidden text-[13px] text-fg-muted sm:block">Click a screen to see it full size.</p>
          </div>
          <SkillGallery skill={skill.id} columns={3} />
        </section>

        {others.length > 0 ? (
          <section aria-labelledby="more" className="mt-16 border-t border-line-subtle pt-10">
            <h2 id="more" className="type-section text-fg-strong">
              More in the showcase
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <li key={other.id}>
                  <Link
                    href={showcaseHref(other.id)}
                    className="group flex items-center gap-4 rounded-xl border border-line-subtle bg-surface-1 p-3 transition-colors hover:border-line hover:bg-surface-2"
                  >
                    {other.preview ? (
                      <Image
                        src={other.preview.src}
                        width={other.preview.width}
                        height={other.preview.height}
                        alt=""
                        sizes="112px"
                        className="aspect-[16/10] w-28 shrink-0 rounded-md object-cover object-top shadow-[0_0_0_1px_var(--line)]"
                      />
                    ) : null}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-fg-strong">{other.id}</span>
                      <span className="mt-0.5 block truncate text-[13px] text-fg-muted">{other.name}</span>
                    </span>
                    <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-fg-muted transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
