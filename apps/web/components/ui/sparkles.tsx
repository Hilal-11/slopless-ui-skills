"use client";

import { useCallback, useId, useMemo, useState } from "react";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { cn } from "@/lib/utils";

// Aceternity sparkles, written for tsparticles 4. Reinstalling an Aceternity component
// that uses sparkles overwrites this file with the tsparticles 3 version, which breaks.

type SparklesProps = {
  className?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
};

async function init(engine: Engine) {
  await loadSlim(engine);
}

export function SparklesCore({
  className,
  background = "transparent",
  minSize = 1,
  maxSize = 3,
  speed = 4,
  particleColor = "#ffffff",
  particleDensity = 120,
}: SparklesProps) {
  const id = useId();
  const [loaded, setLoaded] = useState(false);
  const onLoaded = useCallback(() => setLoaded(true), []);

  // The particles restart when these change, so they keep their identity.
  const options = useMemo<ISourceOptions>(
    () => ({
      background: { color: { value: background } },
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        color: { value: particleColor },
        move: {
          enable: true,
          direction: "none",
          speed: { min: 0.1, max: 1 },
          outModes: { default: "out" },
        },
        number: {
          density: { enable: true, width: 400, height: 400 },
          value: particleDensity,
        },
        opacity: {
          value: { min: 0.1, max: 1 },
          animation: { enable: true, speed, sync: false, startValue: "random" },
        },
        shape: { type: "circle" },
        size: { value: { min: minSize, max: maxSize } },
      },
    }),
    [background, maxSize, minSize, particleColor, particleDensity, speed],
  );

  return (
    <div
      className={cn(
        "transition-opacity duration-1000",
        loaded ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      <ParticlesProvider init={init}>
        <Particles
          id={id}
          className="h-full w-full"
          particlesLoaded={onLoaded}
          options={options}
        />
      </ParticlesProvider>
    </div>
  );
}
