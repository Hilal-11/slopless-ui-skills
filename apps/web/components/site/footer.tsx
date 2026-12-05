import Link from "next/link";
import { ArrowUpRight, Atom, Flame, Hexagon, Mountain, Rocket, Shield, type LucideIcon } from "lucide-react";
import { BrandMark } from "@/components/landing/brand-mark";
import { logos } from "@/components/landing/logos";
import { GitHubMark } from "@/components/site/github-mark";
import { Logo } from "@/components/site/logo";
import { ThemeSelect } from "@/components/site/theme-toggle";
import { CoffeeButton } from "@/components/site/coffee-button";
import { ButtonLink } from "@/components/ui/button";
import { footerAgents, footerNav, site } from "@/lib/site";

const link =
  "inline-flex items-center gap-1 rounded-xs py-1.5 text-sm text-fg-muted transition-colors duration-[120ms] hover:text-fg active:opacity-80";

function FooterLink({ href, label }: { href: string; label: string }) {
  if (!href.startsWith("http")) {
    return (
      <Link href={href} className={link}>
        {label}
      </Link>
    );
  }
  return (
    <a href={href} className={link}>
      {label}
      <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5 text-fg-subtle" />
    </a>
  );
}

type Mark = { name: string; href: string; path?: string; icon?: LucideIcon; brand?: string };

const logoPath = (name: string) => logos.find((logo) => logo.name === name)?.path;

/** Agents first, then frameworks; each opens its docs page. */
const marks: Mark[] = [
  ...footerAgents.map((agent) => ({ name: agent.name, href: "/docs/agents", brand: agent.name })),
  { name: "Next.js", href: "/docs/frameworks/nextjs", path: logoPath("Next.js") },
  { name: "React", href: "/docs/frameworks/react", icon: Atom },
  { name: "Tailwind CSS", href: "/docs/frameworks/tailwind", path: logoPath("Tailwind CSS") },
  { name: "shadcn/ui", href: "/docs/frameworks/shadcn", path: logoPath("shadcn/ui") },
  { name: "Vue", href: "/docs/frameworks/vue", icon: Hexagon },
  { name: "Nuxt", href: "/docs/frameworks/nuxt", icon: Mountain },
  { name: "SvelteKit", href: "/docs/frameworks/sveltekit", icon: Flame },
  { name: "Astro", href: "/docs/frameworks/astro", icon: Rocket },
  { name: "Angular", href: "/docs/frameworks/angular", icon: Shield },
];

function MarkLink({ mark, hidden }: { mark: Mark; hidden?: boolean }) {
  const Icon = mark.icon;
  return (
    <Link
      href={mark.href}
      tabIndex={hidden ? -1 : undefined}
      className="inline-flex h-9 shrink-0 items-center gap-2 rounded-full border border-line-subtle bg-surface-1 px-3.5 text-[13px] font-medium text-fg-muted transition-colors duration-[120ms] hover:border-line hover:text-fg-strong active:opacity-80"
    >
      {mark.brand ? (
        <BrandMark name={mark.brand} className="size-4" />
      ) : mark.path ? (
        <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-4">
          <path d={mark.path} />
        </svg>
      ) : Icon ? (
        <Icon aria-hidden strokeWidth={1.5} className="size-4" />
      ) : null}
      {mark.name}
    </Link>
  );
}

/** Agents and frameworks drift past, fading and blurring out at both edges. */
function AgentRow() {
  return (
    <div className="container-page">
      <div className="flex flex-col items-center gap-5 border-b border-line-subtle py-8 md:flex-row md:gap-8">
        <span className="type-eyebrow shrink-0 text-fg-subtle">Works with</span>
        <div className="marquee relative w-full min-w-0 flex-1 overflow-hidden mask-x-from-85% mask-x-to-100%">
          <div className="marquee-track flex w-max py-1">
            {[0, 1, 2].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 gap-3 pr-3">
                {marks.map((mark) => (
                  <li key={mark.name}>
                    <MarkLink mark={mark} hidden={copy > 0} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-24 backdrop-blur-[3px] [mask-image:linear-gradient(to_right,#000,transparent)]"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-24 backdrop-blur-[3px] [mask-image:linear-gradient(to_left,#000,transparent)]"
          />
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line-subtle">
      <AgentRow />

      <div className="container-page grid gap-14 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="flex flex-col items-start gap-10 lg:col-span-3">
          <Link href="/" aria-label={`${site.name} home`} className="flex rounded-sm">
            <Logo />
          </Link>
          <div className="flex flex-col items-start">
            {/* The bar repeats the redline in the logo mark. */}
            <p className="type-eyebrow flex items-center gap-2 text-fg-muted">
              <span aria-hidden className="h-3 w-0.5 rounded-full bg-brand" />
              Open source
            </p>
            <p className="mt-3 max-w-[30ch] text-[15px] font-medium leading-6 text-fg">
              Follow new skills and presets as they ship.
            </p>
            <ButtonLink href={site.github} size="sm" className="mt-5">
              <GitHubMark className="size-4" />
              Star on GitHub
            </ButtonLink>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5"
        >
          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-semibold text-fg-strong">{group.title}</h2>
              <ul className="mt-4 grid gap-1">
                {group.links.map((item) => (
                  <li key={item.label}>
                    <FooterLink href={item.href} label={item.label} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="container-page">
        <div className="flex flex-col gap-5 border-t border-line-subtle py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-[13px] text-fg-subtle">© 2026 {site.name}</p>
            <Link
              href="/docs/status"
              className="inline-flex items-center gap-2 rounded-xs text-[13px] font-medium text-fg-muted transition-colors duration-[120ms] hover:text-fg active:opacity-80"
            >
              <span aria-hidden className="size-2 rounded-full bg-warning" />
              In preview
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <CoffeeButton size="sm" className="mr-1" />
            <a
              href={site.github}
              aria-label="SloplessUI on GitHub"
              className="inline-flex size-9 items-center justify-center rounded-md text-fg-subtle transition-colors duration-[120ms] hover:bg-surface-3 hover:text-fg active:scale-[0.98]"
            >
              <GitHubMark className="size-4" />
            </a>
            <ThemeSelect />
          </div>
        </div>
      </div>
    </footer>
  );
}
