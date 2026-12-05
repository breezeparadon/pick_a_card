"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { landing } from "@/content/site";
import styles from "./experience-stack.module.css";

type Frame = { title: string; body: string; image: ReactNode };

const rise = {
  waiting: { "--flow-y": "16px", "--flow-opacity": 0.82 },
  visible: { "--flow-y": "0px", "--flow-opacity": 1 },
};

// The scroll range starts 60svh before the first pin. Each following photo
// starts 76svh after the previous one (68svh photo + 8svh gap in the CSS).
const entryDistance = 60;
const frameSpacing = 76;

export function ExperienceStack({ heading, frames, cta }: {
  heading: ReactNode;
  frames: Frame[];
  cta: ReactNode;
}) {
  const track = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 72%", "end 80%"] });
  const totalDistance = entryDistance + (frames.length - 1) * frameSpacing;
  const distance = useTransform(scrollYProgress, [0, 1], [0, totalDistance]);
  const activeStep = useTransform(distance, (value) =>
    Math.max(0, Math.floor((value - entryDistance) / frameSpacing)),
  );
  const [active, setActive] = useState(0);

  useMotionValueEvent(activeStep, "change", setActive);

  return (
    <div className={`mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-20 ${styles.layout}`}>
      <div className={styles.heading}>
        {heading}
        <div className={`mt-5 max-w-md border-t border-night-700 pt-4 ${styles.pinnedCopy}`}>
          <p className="font-gothic text-3xl leading-none tabular-nums text-candy-200">
            {landing.experience.counter(active + 1, frames.length)}
          </p>
          <ol role="list" className="mt-4 space-y-1.5">
            {frames.map(({ title }, index) => (
              <li
                key={title}
                aria-current={index === active ? "step" : undefined}
                className={`border-l-2 py-0.5 pl-3 font-semibold leading-normal ${index === active
                  ? "border-candy-400 text-bone-50"
                  : "border-night-700 text-bone-300/50"}`}
              >
                {title}
              </li>
            ))}
          </ol>
          <p aria-live="polite" aria-atomic="true" className="mt-4 leading-relaxed text-bone-300">
            {frames[active].body}
          </p>
          <div className="mt-5">{cta}</div>
        </div>
      </div>
      <ol ref={track} role="list" className={styles.track}>
        {frames.map((frame, index) => (
          <StackFrame
            key={frame.title}
            frame={frame}
            distance={distance}
            arrival={entryDistance + index * frameSpacing}
            hasNext={index < frames.length - 1}
          />
        ))}
      </ol>
      <div className={`mx-auto mt-8 max-w-[640px] ${styles.flowCopy}`}>{cta}</div>
    </div>
  );
}

function StackFrame({ frame, distance, arrival, hasNext }: {
  frame: Frame;
  distance: MotionValue<number>;
  arrival: number;
  hasNext: boolean;
}) {
  const scale = useTransform(distance, [arrival - entryDistance, arrival], [0.92, 1]);
  const nextArrival = arrival + frameSpacing;
  const dim = useTransform(distance, [nextArrival - entryDistance, nextArrival], [0, hasNext ? 0.55 : 0]);

  return (
    <motion.li
      className={styles.frame}
      variants={rise}
      initial="waiting"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className={`relative isolate overflow-hidden rounded-3xl border border-violet-300/20 bg-night-800 ${styles.photo}`}
        style={{ "--stack-scale": scale } as MotionStyle}
      >
        {frame.image}
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-night-950/40 to-transparent" />
        <motion.div
          aria-hidden="true"
          className={`absolute inset-0 bg-night-950 ${styles.dim}`}
          style={{ "--stack-dim": dim } as MotionStyle}
        />
      </motion.div>
      <div className={`mt-4 ${styles.flowCopy}`}>
        <h3 className="font-display text-xl leading-snug text-bone-50 md:text-2xl">{frame.title}</h3>
        <p className="mt-1 leading-relaxed text-bone-300 md:text-lg">{frame.body}</p>
      </div>
    </motion.li>
  );
}
