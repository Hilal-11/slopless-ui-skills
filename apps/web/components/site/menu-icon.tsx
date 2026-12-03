"use client";

import { motion, type Variants } from "motion/react";

const spring = { type: "spring", stiffness: 420, damping: 26, mass: 0.7 } as const;
const slide = { duration: 0.16, ease: [0.22, 1, 0.36, 1] } as const;

/** Opening: the lines meet, then cross. Closing: they uncross, then part. */
function line(side: 1 | -1): Variants {
  return {
    closed: {
      y: 3.5 * side,
      rotate: 0,
      transition: { rotate: spring, y: { ...slide, duration: 0.24, delay: 0.1 } },
    },
    hover: { y: 4.5 * side, rotate: 0, transition: spring },
    open: {
      y: 0,
      rotate: -45 * side,
      transition: { y: slide, rotate: { ...spring, delay: 0.1 } },
    },
  };
}

const top = line(-1);
const bottom = line(1);
const bar = "absolute top-1/2 left-0 -mt-[0.75px] h-[1.5px] w-full rounded-full bg-current";

/** Two lines that turn into a cross. Follows the variant of its motion parent. */
export function MenuIcon() {
  return (
    <span aria-hidden className="relative block size-[18px]">
      <motion.span variants={top} className={bar} />
      <motion.span variants={bottom} className={bar} />
    </span>
  );
}
