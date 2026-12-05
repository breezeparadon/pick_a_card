"use client";

import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { Fragment, useRef, type ReactNode } from "react";
import { Phrase } from "@/components/shared/phrase";
import styles from "./about.module.css";

export function AboutScene({ wordmark, children }: { wordmark: string; children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <div ref={scene} className="mx-auto max-w-6xl">
      <motion.div
        aria-hidden="true"
        className={`${styles.wordmark} mb-5 text-center font-gothic text-[clamp(5rem,22vw,15rem)] leading-none md:mb-12`}
        style={{ "--wordmark-x": x } as MotionStyle}
      >
        <Phrase text={wordmark} />
      </motion.div>
      {children}
    </div>
  );
}

export function RevealCopy({ paragraphs }: { paragraphs: string[] }) {
  const copy = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: copy, offset: ["start 80%", "end 50%"] });

  return (
    <div ref={copy} className="mt-6 space-y-4 leading-relaxed text-bone-300 md:text-lg">
      {paragraphs.map((paragraph, index) => (
        <RevealParagraph key={paragraph} text={paragraph} index={index} total={paragraphs.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}

function RevealParagraph({ text, index, total, progress }: {
  text: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const phrases = text.split(" ");

  return (
    <p>
      {phrases.map((phrase, phraseIndex) => {
        const start = ((index + phraseIndex / phrases.length) / total) * 0.8;
        return (
          <Fragment key={phraseIndex}>
            {phraseIndex > 0 && " "}
            <RevealPhrase progress={progress} start={start}>{phrase}</RevealPhrase>
          </Fragment>
        );
      })}
    </p>
  );
}

function RevealPhrase({ progress, start, children }: {
  progress: MotionValue<number>;
  start: number;
  children: string;
}) {
  const opacity = useTransform(progress, [start, start + 0.2], [0.15, 1]);
  return <motion.span className={styles.phrase} style={{ "--phrase-opacity": opacity } as MotionStyle}>{children}</motion.span>;
}

export function CollageCard({ className, index, rotation, children }: {
  className: string;
  index: number;
  rotation: string;
  children: ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const clip = useTransform(scrollYProgress, [0, 0.4], ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]);
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const side = [0, -1, 1][index];
  const fanRange = [0.2, 0.62];
  const spread = useTransform(scrollYProgress, fanRange, [`${side * 15}%`, `${side * 58}%`]);
  const fanY = useTransform(scrollYProgress, fanRange, ["0px", side === 0 ? "0px" : "12px"]);
  const angle = useTransform(scrollYProgress, fanRange, [`${side * 4}deg`, `${side * 14}deg`]);

  return (
    <div ref={frame} className={`relative aspect-[480/820] min-w-0 ${styles.frame} ${side === 0 ? styles.center : side < 0 ? styles.left : styles.right} ${className}`}>
      <motion.div
        className={`${styles.card} absolute inset-0`}
        style={{ "--card-y": y, "--card-clip": clip, "--fan-x": spread, "--fan-y": fanY, "--fan-angle": angle } as MotionStyle}
      >
        <div className={`${styles.face} absolute inset-0 overflow-hidden rounded-[8px] bg-night-800 ${rotation} ${styles.rotation}`}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
