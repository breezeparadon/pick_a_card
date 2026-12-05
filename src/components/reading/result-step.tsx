import { motion } from "motion/react";
import { TarotCard } from "@/components/tarot/tarot-card";
import { getReading } from "@/content/readings";
import { positions, reading, topics } from "@/content/site";
import type { DrawnCard, Topic } from "@/content/types";
import { AskMore } from "./ask-more";
import { easeExpo, orientationChip, primaryButton } from "./reading-ui";
import { ShareButton } from "./share-button";

export function ResultStep({
  question, topic, drawn, reduced, onRestart,
}: {
  question: string;
  topic: Topic;
  drawn: DrawnCard[];
  reduced: boolean;
  onRestart: () => void;
}) {
  return (
    <div className="mx-auto mt-8 max-w-3xl">
      <div className="text-start">
        <AskMore question={question} topic={topic} drawn={drawn} />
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
              className="min-w-0 rounded-3xl border border-night-700 bg-night-800/80 p-4 backdrop-blur sm:p-6"
              initial={reduced ? false : { y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : index * 0.08, ease: easeExpo }}
            >
              <div className="flex items-start gap-4 sm:gap-6">
                <TarotCard card={card} reversed={reversed} flipped sizes="(min-width: 640px) 96px, 64px" className="w-16 shrink-0 sm:w-24" />
                <div className="min-w-0 space-y-1.5">
                  <p className="text-sm text-violet-300">{positionCopy.label}</p>
                  <h3 className="font-display text-2xl leading-snug text-bone-50 sm:text-3xl">{card.nameTh}</h3>
                  <p lang="en" className="font-gothic text-xl leading-tight text-violet-300 sm:text-2xl">{card.nameEn}</p>
                  <span className={orientationChip}>{reading.orientation[orientation]}</span>
                  <p className="text-sm leading-relaxed text-bone-300">{positionCopy.intro}</p>
                </div>
              </div>
              {meaning ? (
                <div className="mt-5 space-y-4 leading-relaxed text-bone-50 md:text-lg">
                  <motion.ul
                    aria-label={reading.steps.result.keywordsLabel}
                    className="flex flex-wrap gap-2"
                    initial={reduced ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{ visible: { transition: { staggerChildren: reduced ? 0 : 0.06 } } }}
                  >
                    {meaning.keywords[orientation].map((keyword) => (
                      <motion.li
                        key={keyword}
                        className="rounded-full bg-night-900 px-3 py-1 text-sm text-violet-300"
                        variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
                        transition={{ duration: reduced ? 0 : 0.45, ease: easeExpo }}
                      >
                        {keyword}
                      </motion.li>
                    ))}
                  </motion.ul>
                  <div>
                    <h4 className="font-semibold text-violet-300">{topics[topic].label}</h4>
                    <p>{meaning[orientation][topic]}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-candy-200">{reading.steps.result.adviceLabel}</h4>
                    <p>{meaning.advice[orientation]}</p>
                  </div>
                </div>
              ) : (
                <p className="mt-5 leading-relaxed text-bone-300">{reading.missingReading}</p>
              )}
            </motion.article>
          );
        })}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" className={primaryButton} onClick={onRestart}>{reading.restart}</button>
        <ShareButton topic={topic} drawn={drawn} />
      </div>
    </div>
  );
}
