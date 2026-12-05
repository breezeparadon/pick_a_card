"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Weighted wheel scrolling (Lenis). The window still scrolls natively, so `position: sticky`
 * and Motion's `useScroll` keep working. Disabled for prefers-reduced-motion; touch stays native.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = () => {
      lenisRef.current?.destroy();
      lenisRef.current = reduce.matches
        ? null
        : new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, syncTouch: false, anchors: true, autoToggle: true, autoRaf: true });
    };
    start();
    reduce.addEventListener("change", start);
    return () => {
      reduce.removeEventListener("change", start);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Client-side navigation: Next scrolls the window to the top, but Lenis keeps animating towards
  // the previous page's scroll target (e.g. deep in the long landing page), so the new page ends up
  // near its footer. Jump Lenis to the top on every route change (hash links are left alone).
  useEffect(() => {
    if (window.location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
