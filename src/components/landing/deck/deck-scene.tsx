"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { Children, useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./deck.module.css";

export function DeckScene({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0px", "-120px"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-120px", "0px"]);

  function hold(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.setAttribute("data-held", "");
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" && event.isPrimary) {
      event.currentTarget.removeAttribute("data-held");
    }
  }

  return (
    <div
      ref={target}
      aria-hidden="true"
      className={`grid gap-2 overflow-x-clip ${styles.marquee}`}
      onPointerDown={hold}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
    >
      {Children.map(children, (row, index) => (
        <motion.div className={`relative w-max py-2 ${styles.row}`} style={{ "--scrub-x": index === 0 ? left : right } as MotionStyle}>
          {row}
        </motion.div>
      ))}
    </div>
  );
}
