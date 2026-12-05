import { motion } from "motion/react";
import { useState } from "react";
import { TarotCard } from "@/components/tarot/tarot-card";
import { getReading } from "@/content/readings";
import { positions, reading, topics } from "@/content/site";
import type { DrawnCard, Topic } from "@/content/types";
import { AskMore } from "./ask-more";
import { orientationChip, primaryButton } from "./reading-ui";
import { ShareButton } from "./share-button";
import { revealViewport, viewportReveal, viewportVariants } from "./reveal-motion";

export function ResultStep({
  question, topic, drawn, reduced, onRestart,
}: {
  question: string;
  topic: Topic;
  drawn: DrawnCard[];
  reduced: boolean;
  onRestart: () => void;
}) {
  const [summary, setSummary] = useState<string>();

  return (
    <div className="mx-auto mt-8 max-w-3xl">
      <div className="text-start">
        <AskMore question={question} topic={topic} drawn={drawn} onAnswer={setSummary} />
      </div>
      <h2 className="mt-10 mb-5 text-start font-display text-2xl text-bone-50 sm:text-3xl">
        {reading.steps.result.cardsLabel}
      </h2>
      <div className="grid gap-5 text-start">
        {drawn.map(({ card, position, reversed }, index) => {
          const meaning = getReading(card.id);
          const orientation = reversed ? "reversed" : "upright";
          const positionCopy = positions[position];

          return (
            <motion.article
              key={position}
              initial={false}
              whileInView={reduced ? undefined : "inView"}
              viewport={revealViewport}
              className="min-w-0 rounded-3xl border border-night-700 bg-night-800/80 p-4 backdrop-blur sm:p-6"
            >
              <div className="flex items-start gap-4 sm:gap-6">
                <TarotCard card={card} reversed={reversed} flipped sizes="(min-width: 640px) 96px, 64px" className="w-16 shrink-0 sm:w-24" />
                <motion.div className="min-w-0 space-y-1.5" variants={viewportVariants(index * 0.08)}>
                  <p className="text-sm text-violet-300">{positionCopy.label}</p>
                  <h3 className="font-display text-2xl leading-snug text-bone-50 sm:text-3xl">{card.nameTh}</h3>
                  <p lang="en" className="font-gothic text-xl leading-tight text-violet-300 sm:text-2xl">{card.nameEn}</p>
                  <span className={orientationChip}>{reading.orientation[orientation]}</span>
                  <p className="text-sm leading-relaxed text-bone-300">{positionCopy.intro}</p>
                </motion.div>
              </div>
              {meaning ? (
                <div className="mt-5 space-y-4 leading-relaxed text-bone-50 md:text-lg">
                  <ul
                    aria-label={reading.steps.result.keywordsLabel}
                    className="flex flex-wrap gap-2"
                  >
                    {meaning.keywords[orientation].map((keyword, keywordIndex) => (
                      <motion.li
                        key={keyword}
                        className="rounded-full bg-night-900 px-3 py-1 text-sm text-violet-300"
                        variants={viewportVariants(index * 0.08 + keywordIndex * 0.06)}
                      >
                        {keyword}
                      </motion.li>
                    ))}
                  </ul>
                  <motion.div variants={viewportVariants(index * 0.08)}>
                    <h4 className="font-semibold text-violet-300">{topics[topic].label}</h4>
                    <p>{meaning[orientation][topic]}</p>
                  </motion.div>
                  <motion.div variants={viewportVariants(index * 0.08)}>
                    <h4 className="font-semibold text-candy-200">{reading.steps.result.adviceLabel}</h4>
                    <p>{meaning.advice[orientation]}</p>
                  </motion.div>
                </div>
              ) : (
                <motion.p className="mt-5 leading-relaxed text-bone-300" variants={viewportVariants(index * 0.08)}>{reading.missingReading}</motion.p>
              )}
            </motion.article>
          );
        })}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <motion.button type="button" className={primaryButton} onClick={onRestart} {...viewportReveal(reduced)}>{reading.restart}</motion.button>
        <ShareButton question={question} summary={summary} topic={topic} drawn={drawn} />
      </div>
    </div>
  );
}
