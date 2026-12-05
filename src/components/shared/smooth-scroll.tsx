"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/**
 * Weighted wheel scrolling (Lenis). The window still scrolls natively, so `position: sticky`
 * and Motion's `useScroll` keep working. Disabled for prefers-reduced-motion; touch stays native.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    const start = () => {
      lenis?.destroy();
      lenis = reduce.matches
        ? null
        : new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, syncTouch: false, anchors: true, autoToggle: true, autoRaf: true });
    };
    start();
    reduce.addEventListener("change", start);
    return () => {
      reduce.removeEventListener("change", start);
      lenis?.destroy();
    };
  }, []);
  return null;
}
