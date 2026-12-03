"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { products, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

// Looks like a row of the docs sidebar.
const row =
  "flex h-9 items-center gap-2.5 rounded-sm px-2.5 text-[13px] font-medium transition-colors duration-100";

function ProductIcon({ icon }: Pick<Product, "icon">) {
  return (
    <span aria-hidden className="relative size-5 shrink-0 overflow-hidden rounded-[6px]">
      <Image src={icon} alt="" fill sizes="20px" className="object-cover" />
      <span className="absolute inset-0 rounded-[inherit] inset-ring inset-ring-line" />
    </span>
  );
}

/** Names on the left. The picture on the right follows the name you point at or focus. */
function ProductsPanel() {
  const [active, setActive] = useState(0);
  const current = products[active];

  return (
    <div className="grid w-[484px] grid-cols-[minmax(0,1fr)_264px] gap-1.5 p-1.5">
      <div className="rounded-md bg-surface-1 p-2">
        <ul>
          {products.map((product, index) => {
            const tone =
              index === active ? "bg-fg-strong/[0.08] text-fg-strong" : "text-fg-muted";
            return (
              <li key={product.name} onPointerEnter={() => setActive(index)}>
                {product.href ? (
                  <NavigationMenu.Link
                    href={product.href}
                    target="_blank"
                    rel="noopener"
                    closeOnClick
                    onFocus={() => setActive(index)}
                    className={cn(row, tone, "active:opacity-80")}
                  >
                    <ProductIcon icon={product.icon} />
                    {product.name}
                    <span className="sr-only">(opens in a new tab)</span>
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.5}
                      className={cn(
                        "ml-auto size-3.5 text-fg-muted transition-opacity duration-100",
                        index !== active && "opacity-0",
                      )}
                    />
                  </NavigationMenu.Link>
                ) : (
                  <span className={cn(row, tone, "cursor-default")}>
                    <ProductIcon icon={product.icon} />
                    {product.name}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div aria-hidden>
        <div className="relative aspect-video overflow-hidden rounded-md bg-surface-2">
          {products.map((product, index) => (
            <Image
              key={product.name}
              src={product.image}
              alt=""
              fill
              sizes="264px"
              loading="eager"
              placeholder="blur"
              className={cn(
                "object-cover object-top transition-[opacity,scale] duration-300 ease-out",
                index === active ? "opacity-100" : "scale-[1.03] opacity-0",
              )}
            />
          ))}
          <span className="absolute inset-0 rounded-[inherit] inset-ring inset-ring-line" />
        </div>
        {/* Two lines are kept free, so the panel never changes height. */}
        <div className="min-h-12 px-1.5 pt-2.5">
          <p className="text-[13px] leading-[18px] font-medium text-fg-strong">{current.name}</p>
          <p className="text-xs leading-[18px] text-fg-muted">{current.description}</p>
        </div>
      </div>
    </div>
  );
}

/** Goes inside NavigationMenu.List. */
export function ProductsMenu({ label }: { label: string }) {
  return (
    <NavigationMenu.Item value="products">
      <NavigationMenu.Trigger className="group flex items-center gap-1 rounded-sm px-3 py-2 text-sm font-medium text-fg-muted transition-colors duration-[120ms] hover:text-fg-strong active:opacity-80 data-popup-open:text-fg-strong">
        {label}
        <NavigationMenu.Icon className="transition-[rotate] duration-200 ease-out group-data-popup-open:rotate-180 motion-reduce:transition-none">
          <ChevronDown aria-hidden strokeWidth={1.75} className="size-3.5" />
        </NavigationMenu.Icon>
      </NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ProductsPanel />
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  );
}

/** Goes inside NavigationMenu.Root, after the list. */
export function ProductsPopup() {
  return (
    <NavigationMenu.Portal>
      <NavigationMenu.Positioner
        sideOffset={12}
        align="start"
        collisionPadding={16}
        className="z-50 hidden lg:block"
      >
        <NavigationMenu.Popup className="origin-(--transform-origin) rounded-[16px] border border-line bg-surface-3 shadow-overlay transition-[opacity,scale,translate] duration-200 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:-translate-y-1 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none">
          <NavigationMenu.Viewport />
        </NavigationMenu.Popup>
      </NavigationMenu.Positioner>
    </NavigationMenu.Portal>
  );
}

/** The same products as a section that folds open in the mobile menu. */
export function MobileProducts({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="border-b border-line-subtle">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="flex h-14 w-full items-center justify-between text-lg font-medium text-fg active:opacity-70"
      >
        {label}
        <ChevronDown
          aria-hidden
          strokeWidth={1.5}
          className={cn(
            "size-5 text-fg-muted transition-[rotate] duration-200 ease-out motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              {products.map((product) => {
                const content = (
                  <>
                    <span className="relative h-[45px] w-20 shrink-0 overflow-hidden rounded-md bg-surface-2">
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        sizes="80px"
                        placeholder="blur"
                        className="object-cover object-top"
                      />
                      <span className="absolute inset-0 rounded-[inherit] inset-ring inset-ring-line" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-base leading-6 font-medium text-fg">
                        <ProductIcon icon={product.icon} />
                        {product.name}
                      </span>
                      {product.description ? (
                        <span className="block text-sm leading-5 text-fg-muted">
                          {product.description}
                        </span>
                      ) : null}
                    </span>
                  </>
                );
                return (
                  <li key={product.name} className="last:pb-3">
                    {product.href ? (
                      <a
                        href={product.href}
                        target="_blank"
                        rel="noopener"
                        className="flex items-center gap-4 py-2 active:opacity-70"
                      >
                        {content}
                        <span className="sr-only">(opens in a new tab)</span>
                        <ArrowUpRight
                          aria-hidden
                          strokeWidth={1.5}
                          className="size-4 shrink-0 text-fg-muted"
                        />
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 py-2">{content}</div>
                    )}
                  </li>
                );
              })}
            </motion.ul>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
