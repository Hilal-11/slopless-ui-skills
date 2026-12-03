"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { IconDotsVertical } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

// Based on the Aceternity compare component: any content on both sides, the site's own
// colors, and touch, keyboard and reduced motion support.

const SparklesCore = dynamic(
  () => import("@/components/ui/sparkles").then((module) => module.SparklesCore),
  { ssr: false },
);

type CompareProps = {
  /** Shown left of the line. */
  first: ReactNode;
  /** Shown right of the line. */
  second: ReactNode;
  label: string;
  className?: string;
  initial?: number;
  /** Moves the line by itself until someone takes over. */
  autoplay?: boolean;
  /** Time for one sweep to both sides and back, in milliseconds. */
  duration?: number;
  sparkles?: boolean;
};

export function Compare({
  first,
  second,
  label,
  className,
  initial = 50,
  autoplay = false,
  duration = 7000,
  sparkles = false,
}: CompareProps) {
  const root = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const over = useRef(false);

  // The line moves every frame, so it is written to the page without rendering again.
  function move(percent: number) {
    const value = Math.max(0, Math.min(100, percent));
    root.current?.style.setProperty("--split", `${value}%`);
    if (!range.current) return;
    range.current.value = String(Math.round(value));
    range.current.setAttribute("aria-valuetext", `${Math.round(value)}% before`);
  }

  useEffect(() => {
    if (!autoplay || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let start = 0;
    const from = Number(range.current?.value ?? initial);
    const tick = (now: number) => {
      if (over.current) return;
      start ||= now;
      const time = now - start;
      // Leave from wherever the line is, then join the sweep.
      const join = Math.min(1, time / 600);
      const ease = 1 - (1 - join) ** 3;
      const sweep = initial + 38 * Math.sin((time / duration) * 2 * Math.PI);
      move(from + (sweep - from) * ease);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [autoplay, duration, initial]);

  function follow(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    move(((event.clientX - box.left) / box.width) * 100);
  }

  return (
    <div
      ref={root}
      onPointerEnter={() => {
        over.current = true;
      }}
      onPointerLeave={() => {
        over.current = false;
      }}
      onPointerMove={follow}
      onPointerDown={follow}
      style={{ "--split": `${initial}%` } as CSSProperties}
      className={cn(
        "relative h-full w-full cursor-col-resize touch-pan-y overflow-hidden select-none",
        className,
      )}
    >
      <div className="absolute inset-0">{second}</div>
      <div
        className="absolute inset-0"
        style={{ clipPath: "inset(0 calc(100% - var(--split)) 0 0)" }}
      >
        {first}
      </div>

      <input
        ref={range}
        type="range"
        min={0}
        max={100}
        defaultValue={initial}
        aria-label={label}
        aria-valuetext={`${initial}% before`}
        onChange={(event) => move(Number(event.target.value))}
        className="compare-range peer pointer-events-none absolute inset-0 z-10 h-full w-full opacity-0"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-(--split) z-20 w-0.5 -translate-x-1/2 bg-linear-to-b from-transparent via-brand via-15% to-brand peer-focus-visible:[&>span]:outline-2"
      >
        <div className="absolute inset-y-0 left-0 w-36 bg-linear-to-r from-brand/25 to-transparent mask-[radial-gradient(100px_at_left,white,transparent)]" />
        <div className="absolute top-1/4 left-0 h-1/2 w-10 bg-linear-to-r from-brand/40 to-transparent mask-[radial-gradient(50px_at_left,white,transparent)]" />
        {sparkles ? (
          <div className="absolute top-[12%] left-0 h-3/4 w-10 mask-[radial-gradient(100px_at_left,white,transparent)]">
            <SparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1}
              particleDensity={1200}
              className="h-full w-full"
              particleColor="#ff7a4d"
            />
          </div>
        ) : null}
        <span className="absolute top-[42%] left-1/2 flex h-9 w-6 -translate-1/2 items-center justify-center rounded-md bg-white text-black outline-offset-2 outline-brand">
          <IconDotsVertical className="size-4" />
        </span>
      </div>
    </div>
  );
}
