"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef, type ReactNode } from "react";
import styles from "./hero.module.css";

export function HeroScene({ photo, hint, children }: {
  photo: ReactNode;
  hint: ReactNode;
  children: ReactNode;
}) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const curtain = useTransform(scrollYProgress, [0, 0.5], ["inset(10% 14% round 28px)", "inset(0% 0% round 0px)"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.15, 1]);
  const shade = useTransform(scrollYProgress, [0, 0.5], [0, 0.18]);
  const copyY = useTransform(scrollYProgress, [0.55, 0.95], ["0px", "-60px"]);
  const copyOpacity = useTransform(scrollYProgress, [0.55, 0.95], [1, 0]);
  const copyPointerEvents = useTransform(copyOpacity, (opacity) => opacity < 0.15 ? "none" : "auto");
  const hintOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <div ref={target} className={styles.scene}>
      <div className={`relative isolate flex min-h-svh flex-col justify-end overflow-hidden pt-24 pb-24 ${styles.frame}`}>
        <motion.div className={`pointer-events-none absolute inset-0 -z-10 ${styles.curtain}`} style={{ "--curtain": curtain } as MotionStyle}>
          <motion.div className={`absolute inset-0 ${styles.photo}`} style={{ "--photo-scale": scale } as MotionStyle}>
            {photo}
          </motion.div>
          <motion.div aria-hidden="true" className={`absolute inset-0 bg-night-950 ${styles.shade}`} style={{ "--shade": shade } as MotionStyle} />
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-moon-glow opacity-10" />
          <div className="absolute inset-0 bg-linear-to-t from-night-950 via-night-950/65 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-r from-night-950/85 via-night-950/25 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-night-950/95 to-transparent" />
        </div>
        <motion.div
          className={`mx-auto w-full max-w-6xl px-5 sm:px-10 ${styles.copy}`}
          style={{ "--copy-y": copyY, "--copy-opacity": copyOpacity, "--copy-pointer-events": copyPointerEvents } as MotionStyle}
        >
          {children}
        </motion.div>
        <motion.div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-5 ${styles.hint}`}
          style={{ "--hint-opacity": hintOpacity } as MotionStyle}
        >
          {hint}
        </motion.div>
      </div>
    </div>
  );
}
