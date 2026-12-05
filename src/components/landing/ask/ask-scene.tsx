"use client";

import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";
import styles from "./ask.module.css";

export function AskScene({ title, words, eyebrow, chat, children }: {
  title: string;
  words: string[];
  eyebrow: ReactNode;
  chat: ReactNode;
  children: ReactNode;
}) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start 80%", "end 50%"] });
  const clip = useTransform(scrollYProgress, [0.15, 0.8], ["inset(0 100% 0 0 round 1.5rem)", "inset(0 0% 0 0 round 1.5rem)"]);

  return (
    <div ref={target} className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-2 lg:gap-16">
      <div>
        {eyebrow}
        <h2 id="ask-title" aria-label={title} className="font-display text-3xl leading-snug md:text-5xl">
          {words.map((word, order) => (
            <RevealWord key={order} progress={scrollYProgress} order={order} count={words.length}>{word}</RevealWord>
          ))}
        </h2>
        {children}
      </div>
      <motion.div className={styles.chat} style={{ "--chat-clip": clip } as MotionStyle}>{chat}</motion.div>
    </div>
  );
}

function RevealWord({ progress, order, count, children }: {
  progress: MotionValue<number>;
  order: number;
  count: number;
  children: string;
}) {
  const start = (order / count) * 0.72;
  const opacity = useTransform(progress, [start, start + 0.22], [0.15, 1]);
  return <motion.span aria-hidden="true" className={styles.word} style={{ "--word-opacity": opacity } as MotionStyle}>{children}</motion.span>;
}
