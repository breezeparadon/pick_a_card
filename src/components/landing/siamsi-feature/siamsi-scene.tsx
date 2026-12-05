"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef, useState, type ReactNode } from "react";

import { revealBlur, revealFilter } from "../reveal";
import styles from "./siamsi.module.css";

export function SiamsiScene({ art, children }: { art: ReactNode; children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "start 20%"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const fullyOpen = progress >= 1;
    if (fullyOpen !== open) setOpen(fullyOpen);
  });
  const clip = useTransform(scrollYProgress, (progress) => {
    const remaining = 1 - progress;
    return `inset(${22 * remaining}% ${26 * remaining}% round ${999 * remaining}px)`;
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const copyRange = [0.6, 1];
  const opacity = useTransform(scrollYProgress, copyRange, [0, 1]);
  const y = useTransform(scrollYProgress, copyRange, ["28px", "0px"]);
  const blur = useTransform(scrollYProgress, copyRange, [revealBlur, 0]);
  const filter = useTransform(blur, revealFilter);
  const pointerEvents = useTransform(opacity, (value) => value < 0.5 ? "none" : "auto");

  return (
    <div ref={target} className={`relative isolate overflow-clip ${styles.panel}`}>
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 bg-night-800 ${styles.backdrop}`}
        style={{ "--siamsi-clip": clip } as MotionStyle}
      >
        <div className={`absolute -bottom-1/4 -left-1/4 h-3/4 w-3/4 blur-[10px] ${styles.candySmoke}`} />
        <div className={`absolute -right-1/4 -top-1/4 h-3/4 w-3/4 blur-[10px] ${styles.violetSmoke}`} />
        <motion.div
          data-open={open}
          className={`absolute inset-x-0 flex justify-center ${styles.art}`}
          style={{ "--siamsi-scale": scale } as MotionStyle}
        >
          {art}
        </motion.div>
      </motion.div>
      <motion.div
        className={`mx-auto w-full max-w-6xl px-6 pb-10 text-center text-bone-50 md:pb-14 ${styles.copy}`}
        style={{
          "--siamsi-opacity": opacity,
          "--siamsi-y": y,
          "--siamsi-filter": filter,
          "--siamsi-pointer": pointerEvents,
        } as MotionStyle}
      >
        {children}
      </motion.div>
    </div>
  );
}
