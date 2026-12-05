"use client";

import { motion, useInView, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef, type ReactNode } from "react";
import styles from "./cta.module.css";

export function CtaScene({ moon, children }: { moon: ReactNode; children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const inView = useInView(target);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "start 30%"] });
  const clip = useTransform(
    scrollYProgress,
    (progress) => {
      const remaining = 1 - progress;
      return `inset(${14 * remaining}% ${22 * remaining}% round ${999 * remaining + 32 * progress}px)`;
    },
  );
  const y = useTransform(scrollYProgress, [0, 1], ["60px", "0px"]);

  return (
    <div ref={target} data-in-view={inView} className={`relative isolate mx-auto max-w-6xl px-5 py-16 text-center md:py-28 ${styles.scene}`}>
      <motion.div aria-hidden="true" className={`absolute inset-0 -z-20 rounded-4xl border border-violet-300/20 bg-night-800 bg-moon-glow ${styles.panel}`} style={{ "--panel-clip": clip } as MotionStyle} />
      <motion.div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-3 -z-10 text-candy-200/15 ${styles.moon}`} style={{ "--moon-y": y } as MotionStyle}>
        {moon}
      </motion.div>
      {children}
    </div>
  );
}
