import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { ThemeSelect } from "@/components/site/theme-toggle";
import { ButtonLink } from "@/components/ui/button";
import { footerNav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line-subtle">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="flex flex-col items-start gap-5 md:col-span-5">
          <Logo />
          <p className="max-w-[34ch] text-sm leading-6 text-fg-muted">{site.description}</p>
          <ButtonLink href="/skills" variant="secondary" size="sm">
            Browse skills
          </ButtonLink>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:col-span-7"
        >
          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-semibold text-fg">{group.title}</h2>
              <ul className="mt-4 grid gap-1">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex rounded-xs py-1.5 text-sm text-fg-muted transition-colors duration-[120ms] hover:text-fg active:opacity-80"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-line-subtle">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-6">
          <p className="text-[13px] text-fg-muted">© 2026 {site.name}</p>
          <ThemeSelect />
        </div>
      </div>
    </footer>
  );
}
