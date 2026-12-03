"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { mainNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const iconButton =
  "inline-flex size-10 items-center justify-center rounded-md text-fg-muted transition-colors duration-[120ms] hover:bg-surface-3 hover:text-fg active:scale-[0.98]";

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58l-.02-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22l-.01 3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-3 pt-3 md:px-6 md:pt-4">
      {/* Part of the page at the top. Becomes a floating bar once you scroll. */}
      <div
        className={cn(
          "pointer-events-auto mx-auto flex h-14 items-center gap-6 rounded-[18px] border transition-[width,padding,background-color,border-color,box-shadow,backdrop-filter] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          scrolled
            ? "w-[min(100%,1180px)] border-line bg-surface-1/95 pr-2 pl-4 shadow-float backdrop-blur-xl md:pl-5"
            : "w-[min(100%,calc(var(--page-width)-48px))] border-transparent bg-transparent pr-0 pl-[7px] lg:pr-[7px]",
        )}
      >
        <Link href="/" aria-label={`${site.name} home`} className="flex rounded-sm">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-sm px-3 py-2 text-sm font-medium transition-colors duration-[120ms] hover:text-fg-strong active:opacity-80",
                  active ? "text-fg" : "text-fg-muted",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <a
            href={site.github}
            aria-label="SloplessUI on GitHub"
            className={cn(iconButton, "hidden sm:inline-flex")}
          >
            <GitHubMark className="size-[18px]" />
          </a>
          <Link
            href="/login"
            className="hidden rounded-sm px-2 py-2 text-sm font-medium text-fg-muted transition-colors duration-[120ms] hover:text-fg-strong active:opacity-80 sm:inline-flex"
          >
            Log in
          </Link>
          <ButtonLink
            href="/docs"
            className="ml-1 hidden rounded-[12px] px-4 sm:inline-flex"
          >
            Get started
          </ButtonLink>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger aria-label="Open menu" className={cn(iconButton, "lg:hidden")}>
              <Menu aria-hidden strokeWidth={1.5} className="size-5" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Popup className="fixed inset-0 z-50 flex flex-col bg-canvas transition-opacity duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0">
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="container-page flex h-20 shrink-0 items-center justify-between">
                  <Logo />
                  <Dialog.Close aria-label="Close menu" className={iconButton}>
                    <X aria-hidden strokeWidth={1.5} className="size-5" />
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="container-page flex-1 overflow-y-auto pt-4">
                  {mainNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="flex h-14 items-center border-b border-line-subtle text-lg font-medium text-fg active:opacity-70"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="container-page grid gap-3 py-6">
                  <ButtonLink href="/docs" size="lg" onClick={() => setOpen(false)}>
                    Get started
                  </ButtonLink>
                  <div className="flex items-center justify-center gap-2">
                    <Link
                      href="/login"
                      onClick={() => setOpen(false)}
                      className="inline-flex h-11 items-center px-4 text-base font-medium text-fg active:opacity-70"
                    >
                      Log in
                    </Link>
                    <a
                      href={site.github}
                      aria-label="SloplessUI on GitHub"
                      className={cn(iconButton, "size-11 text-fg")}
                    >
                      <GitHubMark className="size-5" />
                    </a>
                  </div>
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
