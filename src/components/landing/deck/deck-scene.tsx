"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { Children, useRef, type ReactNode } from "react";
import styles from "./deck.module.css";

export function DeckScene({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0px", "-120px"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-120px", "0px"]);

  return (
    <div ref={target} aria-hidden="true" className={`grid gap-2 overflow-x-clip ${styles.marquee}`}>
      {Children.map(children, (row, index) => (
        <motion.div className={`relative w-max py-2 ${styles.row}`} style={{ "--scrub-x": index === 0 ? left : right } as MotionStyle}>
          {row}
        </motion.div>
      ))}
    </div>
  );
}
