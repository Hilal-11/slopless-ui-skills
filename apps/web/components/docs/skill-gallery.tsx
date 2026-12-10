"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { showcase } from "@/lib/skills";
import { cn } from "@/lib/utils";

/** Every showcase screen for one skill. Click one to view it large; arrows and Esc work in the viewer. */
export function SkillGallery({ skill, columns = 2 }: { skill: string; columns?: 2 | 3 }) {
  const items = showcase.filter((item) => item.skill === skill);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = (index: number) => {
    setOpen(index);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback(
    (by: number) => setOpen((current) => (current === null ? current : (current + by + items.length) % items.length)),
    [items.length],
  );

  // Lock the page behind the viewer while it is open.
  useEffect(() => {
    if (open === null) return;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  const current = open === null ? null : items[open];

  return (
    <>
      <ul className={cn("not-prose my-6 grid gap-4 sm:grid-cols-2", columns === 3 && "lg:grid-cols-3")}>
        {items.map((item, index) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => show(index)}
              aria-label={`View larger: ${item.title}`}
              className="group block w-full overflow-hidden rounded-xl border border-line-subtle bg-surface-2 px-3 pt-3 text-left outline-none transition-colors duration-200 hover:border-line focus-visible:ring-2 focus-visible:ring-fg-muted"
            >
              <span className="relative block aspect-[16/10] overflow-hidden rounded-t-md shadow-[0_0_0_1px_var(--line)]">
                <Image
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-2 right-2 grid size-7 place-items-center rounded-md border border-line bg-surface-1/90 text-fg-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand aria-hidden strokeWidth={1.5} className="size-3.5" />
                </span>
              </span>
            </button>
            <p className="mt-2 text-[13px] text-fg-muted">{item.title}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Screenshot viewer"
        onClose={() => setOpen(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="gallery-dialog fixed inset-0 m-0 size-full max-h-none max-w-none bg-transparent p-0 text-fg backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        {current ? (
          <div
            className="flex size-full flex-col"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <div className="flex h-14 shrink-0 items-center justify-between gap-4 px-4 sm:px-6">
              <p className="min-w-0 truncate text-sm text-fg">
                <span className="font-medium text-fg-strong">{current.title}</span>
                <span className="text-fg-muted"> · {current.project}</span>
              </p>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-fg-muted tabular-nums">
                  {open! + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="grid size-9 place-items-center rounded-full border border-line bg-surface-1 text-fg-muted transition-colors hover:bg-surface-3 hover:text-fg"
                >
                  <X aria-hidden strokeWidth={1.5} className="size-4" />
                </button>
              </div>
            </div>

            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20"
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <Image
                key={current.src}
                src={current.src}
                width={current.width}
                height={current.height}
                alt={current.alt}
                sizes="92vw"
                className="gallery-image max-h-full w-auto max-w-full rounded-lg object-contain shadow-[0_0_0_1px_var(--line),0_32px_64px_-24px_rgb(0_0_0/0.6)]"
              />
              {items.length > 1 ? (
                <>
                  <NavButton side="left" onClick={() => step(-1)} />
                  <NavButton side="right" onClick={() => step(1)} />
                </>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous screenshot" : "Next screenshot"}
      className={cn(
        "absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface-1/90 text-fg-muted transition-colors hover:bg-surface-3 hover:text-fg max-sm:top-auto max-sm:bottom-8 max-sm:translate-y-0",
        side === "left" ? "left-3 sm:left-5" : "right-3 sm:right-5",
      )}
    >
      <Icon aria-hidden strokeWidth={1.5} className="size-5" />
    </button>
  );
}
