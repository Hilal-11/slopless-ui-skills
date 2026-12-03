"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { mainNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const iconButton =
  "inline-flex size-10 items-center justify-center rounded-md text-fg-muted transition-colors duration-[120ms] hover:bg-surface-3 hover:text-fg active:scale-[0.98]";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-200",
        scrolled
          ? "border-line-subtle bg-canvas/75 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center gap-8">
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
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors duration-[120ms] hover:text-fg active:opacity-80",
                  active ? "text-fg" : "text-fg-muted",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <a
            href={site.github}
            className="hidden h-9 items-center rounded-full px-4 text-sm font-medium text-fg-muted transition-colors duration-[120ms] hover:bg-surface-3 hover:text-fg lg:inline-flex"
          >
            GitHub
          </a>
          <ButtonLink href="/docs" size="sm" className="hidden sm:inline-flex">
            Get started
          </ButtonLink>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger aria-label="Open menu" className={cn(iconButton, "lg:hidden")}>
              <Menu aria-hidden strokeWidth={1.5} className="size-5" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Popup className="fixed inset-0 z-50 flex flex-col bg-canvas transition-opacity duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0">
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="container-page flex h-16 shrink-0 items-center justify-between">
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
                  <ButtonLink href={site.github} size="lg" variant="secondary">
                    View on GitHub
                  </ButtonLink>
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
