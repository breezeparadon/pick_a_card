"use client";

import { AnimatePresence, motion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { ReadingLink } from "./reading-link";
import { blurIn, revealEase } from "./reveal";

export function FloatingCta() {
  const { scrollY } = useScroll();
  const threshold = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const start = document.getElementById("start");
    const marker = threshold.current;
    if (!start || !marker) return;

    let inView = false;
    let minimum = marker.offsetTop;
    let wasVisible = false;
    const update = (y: number) => {
      const next = y > minimum && !inView;
      if (next !== wasVisible) {
        wasVisible = next;
        setVisible(next);
      }
    };
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update(scrollY.get());
    });
    const resize = () => {
      minimum = marker.offsetTop;
      update(scrollY.get());
    };

    intersection.observe(start);
    window.addEventListener("resize", resize);
    const unsubscribe = scrollY.on("change", update);

    return () => {
      intersection.disconnect();
      window.removeEventListener("resize", resize);
      unsubscribe();
    };
  }, [scrollY]);

  return (
    <>
      <div ref={threshold} aria-hidden="true" className="pointer-events-none fixed top-[90svh] h-0" />
      <AnimatePresence>
        {visible && (
          <motion.div
            className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 hidden rounded-full shadow-lg shadow-night-950/80 motion-reduce:transform-none! motion-reduce:filter-none! md:block"
            initial={{ ...blurIn.hidden, y: 20, opacity: 0 }}
            animate={{ ...blurIn.visible, y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: revealEase }}
            exit={{
              y: 20,
              opacity: 0,
              pointerEvents: "none",
              transition: { type: "spring", stiffness: 260, damping: 24 },
            }}
          >
            <ReadingLink>{nav.start}</ReadingLink>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
