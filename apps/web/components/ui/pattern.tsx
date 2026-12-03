"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type PatternVariant = "pixels" | "boxes" | "blocks" | "dots" | "crosses";

interface Cell {
  x: number;
  y: number;
  w: number;
  h: number;
  alpha: number;
  /** How much the cell brightens while it twinkles. 0 keeps it still. */
  twinkle: number;
  phase: number;
  speed: number;
}

interface Ripple {
  x: number;
  y: number;
  start: number;
}

const FRAME_MS = 1000 / 24;
const POINTER_RADIUS = 110;
const RIPPLE_MS = 900;

/** Same input, same output: the pattern never reshuffles when the page resizes. */
function random(x: number, y: number, seed: number) {
  let h = Math.imul(x + 1, 374761393) ^ Math.imul(y + 1, 668265263) ^ Math.imul(seed, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Smooth noise, so bright cells gather in loose groups. */
function cluster(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = (x - xi) ** 2 * (3 - 2 * (x - xi));
  const v = (y - yi) ** 2 * (3 - 2 * (y - yi));
  const top = random(xi, yi, 7) * (1 - u) + random(xi + 1, yi, 7) * u;
  const bottom = random(xi, yi + 1, 7) * (1 - u) + random(xi + 1, yi + 1, 7) * u;
  return top * (1 - v) + bottom * v;
}

const grid: Record<PatternVariant, { pitch: number; row: number }> = {
  pixels: { pitch: 5, row: 5 },
  boxes: { pitch: 28, row: 28 },
  blocks: { pitch: 12, row: 14 },
  dots: { pitch: 11, row: 11 },
  crosses: { pitch: 22, row: 22 },
};

function createCells(variant: PatternVariant, width: number, height: number): Cell[] {
  const { pitch, row } = grid[variant];
  const cells: Cell[] = [];
  const columns = Math.ceil(width / pitch);
  const rows = Math.ceil(height / row);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const r = random(x, y, 1);
      const group = 0.5 + cluster(x / 9, y / 5);
      const bright = r > 0.94 ? 1 : r > 0.7 ? 0.45 : r > 0.4 ? 0.18 : 0;
      const live = random(x, y, 2) > 0.62;
      const base = { x: x * pitch, y: y * row, w: pitch - 1, h: row - 1 };
      const motion = {
        phase: random(x, y, 3) * Math.PI * 2,
        speed: 0.5 + random(x, y, 4) * 1.1,
      };

      if (variant === "pixels") {
        cells.push({
          ...base,
          ...motion,
          alpha: 0.022 + bright * 0.075 * group,
          twinkle: live ? 0.05 + bright * 0.05 : 0,
        });
      } else if (variant === "blocks") {
        // Bricks of 1 to 4 columns, shifted on every row.
        let span = 1 + Math.floor(random(x, y, 5) * 4);
        span = Math.min(span, columns - x);
        cells.push({
          ...base,
          ...motion,
          x: x * pitch - (y % 2) * 6,
          w: span * pitch - 2,
          h: row - 2,
          alpha: 0.018 + bright * 0.055 * group,
          twinkle: live ? 0.035 : 0,
        });
        x += span - 1;
      } else if (variant === "boxes") {
        cells.push({
          ...base,
          ...motion,
          w: pitch,
          h: row,
          alpha: bright * 0.05 * group,
          twinkle: live ? 0.04 : 0,
        });
      } else {
        cells.push({
          ...base,
          ...motion,
          alpha: 0.12 + bright * 0.26 * group,
          twinkle: live ? 0.22 : 0,
        });
      }
    }
  }
  return cells;
}

function paint(ctx: CanvasRenderingContext2D, variant: PatternVariant, cell: Cell) {
  if (variant === "dots") {
    ctx.fillRect(cell.x + 5, cell.y + 5, 1.5, 1.5);
  } else if (variant === "crosses") {
    ctx.fillRect(cell.x + 8, cell.y + 11, 7, 1);
    ctx.fillRect(cell.x + 11, cell.y + 8, 1, 7);
  } else if (variant === "boxes") {
    ctx.fillRect(cell.x + 1, cell.y + 1, cell.w - 1, cell.h - 1);
  } else {
    ctx.fillRect(cell.x, cell.y, cell.w, cell.h);
  }
}

/**
 * Decorative animated grid, drawn in the current text color.
 * It stops off screen and stays still for people who ask for less motion.
 */
export function Pattern({
  variant = "pixels",
  strength = 1,
  glow = false,
  ripple = false,
  className,
}: {
  variant?: PatternVariant;
  strength?: number;
  /** Brighten cells near the pointer. */
  glow?: boolean;
  /** Send a wave across the cells when the pointer enters the parent. */
  ripple?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, power: 0, target: 0 };
    let ripples: Ripple[] = [];
    let cells: Cell[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = false;

    function draw(now: number) {
      if (!ctx || !canvas) return;
      const t = now / 1000;
      const animated = !still.matches;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = getComputedStyle(canvas).color;

      if (variant === "boxes") {
        ctx.globalAlpha = Math.min(1, 0.05 * strength);
        for (let x = 0; x <= width; x += grid.boxes.pitch) ctx.fillRect(x, 0, 1, height);
        for (let y = 0; y <= height; y += grid.boxes.row) ctx.fillRect(0, y, width, 1);
      }

      pointer.power += (pointer.target - pointer.power) * 0.15;
      ripples = ripples.filter((wave) => now - wave.start < RIPPLE_MS);

      for (const cell of cells) {
        let alpha = cell.alpha;
        if (animated) {
          if (cell.twinkle) {
            const wave = Math.sin(t * cell.speed + cell.phase);
            if (wave > 0) alpha += cell.twinkle * wave ** 3;
          }
          const cx = cell.x + cell.w / 2;
          const cy = cell.y + cell.h / 2;
          if (pointer.power > 0.01) {
            const near = 1 - Math.hypot(cx - pointer.x, cy - pointer.y) / POINTER_RADIUS;
            if (near > 0) alpha += near * near * 0.12 * pointer.power;
          }
          for (const wave of ripples) {
            const age = now - wave.start;
            const gap = (Math.hypot(cx - wave.x, cy - wave.y) - age * 0.32) / 22;
            if (gap > -2.5 && gap < 2.5)
              alpha += 0.06 * Math.exp(-gap * gap) * (1 - age / RIPPLE_MS);
          }
        }
        if (alpha < 0.004) continue;
        ctx.globalAlpha = Math.min(1, alpha * strength);
        paint(ctx, variant, cell);
      }
      ctx.globalAlpha = 1;
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      draw(now);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (visible && !still.matches) frame = requestAnimationFrame(loop);
      else draw(0);
    }

    const resize = new ResizeObserver(() => {
      // Layout size, so a pressed (scaled) button does not redraw its pattern.
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      cells = createCells(variant, width, height);
      draw(performance.now());
    });
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const theme = new MutationObserver(() => draw(performance.now()));

    function move(event: PointerEvent) {
      if (!canvas || event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      const inside =
        pointer.x > 0 && pointer.y > 0 && pointer.x < box.width && pointer.y < box.height;
      pointer.target = inside ? 1 : 0;
    }
    function wave(event: PointerEvent) {
      if (!canvas) return;
      const box = canvas.getBoundingClientRect();
      ripples.push({
        x: event.clientX - box.left,
        y: event.clientY - box.top,
        start: performance.now(),
      });
    }

    resize.observe(canvas);
    onScreen.observe(canvas);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    still.addEventListener("change", update);
    if (glow) window.addEventListener("pointermove", move, { passive: true });
    if (ripple) {
      parent.addEventListener("pointerenter", wave);
      parent.addEventListener("pointerdown", wave);
    }

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      theme.disconnect();
      still.removeEventListener("change", update);
      window.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerenter", wave);
      parent.removeEventListener("pointerdown", wave);
    };
  }, [variant, strength, glow, ripple]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    />
  );
}
