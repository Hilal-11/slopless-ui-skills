"use client";

import dynamic from "next/dynamic";

// Loaded after the page, so the particle library never delays the first screen.
const SparklesCore = dynamic(
  () => import("@/components/ui/sparkles").then((module) => module.SparklesCore),
  { ssr: false },
);

/** A line of light with sparkles falling from it. White in dark, black in light. */
export function SparkleField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[280px]">
      <span className="absolute inset-x-[8%] top-0 h-px bg-linear-to-r from-transparent via-fg-strong/50 to-transparent" />
      <span className="absolute inset-x-[34%] top-0 h-px bg-linear-to-r from-transparent via-fg-strong to-transparent" />
      <span className="absolute inset-x-[22%] top-0 h-24 bg-radial-[50%_100%_at_50%_0%] from-fg-strong/9 to-transparent" />
      <SparklesCore
        minSize={0.4}
        maxSize={1.1}
        speed={1.6}
        particleDensity={320}
        className="sparkle-field absolute inset-x-[6%] inset-y-0 mask-[radial-gradient(50%_100%_at_50%_0%,black_20%,transparent)]"
      />
    </div>
  );
}
