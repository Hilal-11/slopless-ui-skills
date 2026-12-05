"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Light smoothing for mouse wheels and trackpads. Touch keeps native scrolling,
 * and Lenis turns itself off for people who ask for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.14,
      anchors: { offset: -100 },
      stopInertiaOnNavigate: true,
    });

    // The mobile menu locks the page with overflow: hidden. Lenis must stop with it.
    const root = document.documentElement;
    const sync = () => (root.style.overflow === "hidden" ? lenis.stop() : lenis.start());
    const watch = new MutationObserver(sync);
    watch.observe(root, { attributeFilter: ["style"] });

    return () => {
      watch.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}
