import { motion } from "motion/react";

const thaiWords = new Intl.Segmenter("th", { granularity: "word" });
const fadeDuration = 0.15;

export function Answer({ text }: { text: string }) {
  const parts = Array.from(thaiWords.segment(text));
  const wordCount = parts.filter(({ isWordLike }) => isWordLike).length;
  const stagger = Math.min(0.02, (1.5 - fadeDuration) / Math.max(1, wordCount));
  let wordsSeen = 0;

  return (
    <p className="whitespace-pre-wrap wrap-anywhere">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {parts.map(({ segment, index, isWordLike }) => {
          const delay = Math.max(0, wordsSeen - (isWordLike ? 0 : 1)) * stagger;
          if (isWordLike) wordsSeen += 1;
          return (
            <motion.span
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: fadeDuration, delay }}
              className="motion-reduce:opacity-100!"
            >
              {segment}
            </motion.span>
          );
        })}
      </span>
    </p>
  );
}
