"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef, type ReactNode } from "react";

import styles from "./siamsi.module.css";

export function SiamsiScene({ photo, children }: { photo: ReactNode; children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "start 20%"] });
  const clip = useTransform(scrollYProgress, (progress) => {
    const remaining = 1 - progress;
    return `inset(${22 * remaining}% ${26 * remaining}% round ${999 * remaining + 24 * progress}px)`;
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const opacity = useTransform(scrollYProgress, [0.6, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0.6, 1], ["28px", "0px"]);
  const pointerEvents = useTransform(opacity, (value) => value < 0.5 ? "none" : "auto");

  return (
    <div ref={target} className="relative isolate grid min-h-[28rem] place-items-center overflow-clip rounded-[24px] bg-night-900 md:min-h-[min(38rem,80svh)]">
      <motion.div className={`pointer-events-none absolute inset-0 -z-10 ${styles.backdrop}`} style={{ "--siamsi-clip": clip } as MotionStyle}>
        <motion.div className={`absolute inset-0 ${styles.photo}`} style={{ "--siamsi-scale": scale } as MotionStyle}>
          {photo}
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-night-950/65 via-night-950/85 to-night-950/90" />
        <div aria-hidden="true" className={`absolute -bottom-1/4 -left-1/4 h-3/4 w-3/4 blur-[10px] ${styles.candySmoke}`} />
        <div aria-hidden="true" className={`absolute -right-1/4 -top-1/4 h-3/4 w-3/4 blur-[10px] ${styles.violetSmoke}`} />
      </motion.div>
      <motion.div
        className={`mx-auto w-full max-w-6xl px-6 py-16 text-center text-bone-50 ${styles.copy}`}
        style={{
          "--siamsi-opacity": opacity,
          "--siamsi-y": y,
          "--siamsi-pointer": pointerEvents,
        } as MotionStyle}
      >
        {children}
      </motion.div>
    </div>
  );
}
