"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { AnimatePresence, motion, MotionConfig, type Variants } from "motion/react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { MenuIcon } from "@/components/site/menu-icon";
import { MobileProducts, ProductsMenu, ProductsPopup } from "@/components/site/products-menu";
import { mainNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const iconButton =
  "inline-flex size-10 items-center justify-center rounded-md text-fg-muted transition-colors duration-[120ms] hover:bg-surface-3 hover:text-fg active:scale-[0.98]";

const panel: Variants = {
  closed: { opacity: 0, transition: { duration: 0.2, ease: "easeOut" } },
  open: {
    opacity: 1,
    transition: { duration: 0.2, ease: "easeOut", delayChildren: 0.06, staggerChildren: 0.035 },
  },
};

const panelItem: Variants = {
  closed: { opacity: 0, y: 10, transition: { duration: 0.15 } },
  open: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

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
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open the page behind it cannot scroll or take focus.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggle.current?.focus({ preventScroll: true });
    };
    const desktop = matchMedia("(width >= 64rem)");
    const behind = [...(header.current?.parentElement?.children ?? [])].filter(
      (element) => element !== header.current,
    );
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    behind.forEach((element) => element.setAttribute("inert", ""));
    document.documentElement.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", close);
    desktop.addEventListener("change", close);
    return () => {
      behind.forEach((element) => element.removeAttribute("inert"));
      document.documentElement.style.overflow = "";
      document.body.style.paddingRight = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", close);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={header}
        className="pointer-events-none sticky top-0 z-40 px-3 pt-3 md:px-6 md:pt-4"
      >
        {/* Part of the page at the top. Becomes a floating bar once you scroll. */}
        <div
          className={cn(
            "pointer-events-auto mx-auto flex h-14 items-center gap-6 rounded-[18px] border transition-[width,padding,background-color,border-color,box-shadow,backdrop-filter] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            scrolled
              ? "w-[min(100%,1180px)] border-line bg-surface-1/95 pr-2 pl-4 shadow-float backdrop-blur-xl md:pl-5"
              : "w-[min(100%,calc(var(--page-width)-48px))] border-transparent bg-transparent pr-0 pl-[7px] lg:pr-[7px]",
          )}
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            aria-label={`${site.name} home`}
            className="flex rounded-sm"
          >
            <Logo />
          </Link>

          <NavigationMenu.Root aria-label="Main" className="hidden lg:block">
            <NavigationMenu.List className="flex items-center gap-1">
              {mainNav.map((item) => {
                if (!item.href) return <ProductsMenu key={item.label} label={item.label} />;
                const active = pathname === item.href;
                return (
                  <NavigationMenu.Item key={item.href}>
                    <NavigationMenu.Link
                      active={active}
                      render={<Link href={item.href} />}
                      className={cn(
                        "block rounded-sm px-3 py-2 text-sm font-medium transition-colors duration-[120ms] hover:text-fg-strong active:opacity-80",
                        active ? "text-fg" : "text-fg-muted",
                      )}
                    >
                      {item.label}
                    </NavigationMenu.Link>
                  </NavigationMenu.Item>
                );
              })}
            </NavigationMenu.List>
            <ProductsPopup />
          </NavigationMenu.Root>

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
              onClick={() => setOpen(false)}
              className="hidden rounded-sm px-2 py-2 text-sm font-medium text-fg-muted transition-colors duration-[120ms] hover:text-fg-strong active:opacity-80 sm:inline-flex"
            >
              Log in
            </Link>
            <ButtonLink
              href="/docs"
              onClick={() => setOpen(false)}
              className="ml-1 hidden rounded-[12px] px-4 sm:inline-flex"
            >
              Get started
            </ButtonLink>

            <motion.button
              ref={toggle}
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
              initial={false}
              animate={open ? "open" : "closed"}
              whileHover={open ? "open" : "hover"}
              whileTap={{ scale: 0.92 }}
              className={cn(iconButton, "active:scale-100 sm:ml-2 lg:hidden", open && "text-fg")}
            >
              <MenuIcon />
            </motion.button>
          </div>
        </div>

        {/* Sits behind the bar, so the button that opened it also closes it. */}
        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-menu"
              variants={panel}
              initial="closed"
              animate="open"
              exit={{ opacity: 0, pointerEvents: "none", transition: { duration: 0.18 } }}
              className="pointer-events-auto fixed inset-0 -z-10 flex flex-col bg-canvas pt-20 lg:hidden"
            >
              <nav
                aria-label="Mobile"
                className="container-page flex-1 overflow-y-auto overscroll-contain pt-4"
              >
                {mainNav.map((item) => (
                  <motion.div key={item.label} variants={panelItem}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className="flex h-14 items-center border-b border-line-subtle text-lg font-medium text-fg active:opacity-70"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <MobileProducts label={item.label} />
                    )}
                  </motion.div>
                ))}
              </nav>
              <motion.div variants={panelItem} className="container-page grid gap-3 py-6 sm:hidden">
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
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
