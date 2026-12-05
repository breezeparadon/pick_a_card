"use client";

import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { Fragment, useRef, type ReactNode } from "react";
import styles from "./about.module.css";

export function AboutScene({ wordmark, children }: { wordmark: string; children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <div ref={scene} className="mx-auto max-w-6xl">
      <motion.div
        aria-hidden="true"
        className={`${styles.wordmark} mb-8 text-center font-gothic text-[clamp(5rem,22vw,15rem)] leading-none md:mb-12`}
        style={{ "--wordmark-x": x } as MotionStyle}
      >
        {wordmark}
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

export function CollagePhoto({ className, children }: { className: string; children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const clip = useTransform(scrollYProgress, [0, 0.4], ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]);
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <div ref={frame} className={`relative min-w-0 ${className}`}>
      <motion.div
        className={`${styles.frame} absolute inset-0 overflow-hidden rounded-3xl bg-night-800`}
        style={{ "--photo-clip": clip } as MotionStyle}
      >
        <motion.div className={`${styles.photo} absolute inset-0`} style={{ "--photo-y": y } as MotionStyle}>
          {children}
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-night-950/40 to-transparent" />
        </motion.div>
      </motion.div>
    </div>
  );
}
