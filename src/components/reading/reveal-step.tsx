import { motion, useIsPresent } from "motion/react";
import { useEffect, useRef } from "react";
import { TarotCard } from "@/components/tarot/tarot-card";
import { positions, reading } from "@/content/site";
import type { DrawnCard } from "@/content/types";
import { easeExpo, focusRing, orientationChip, primaryButton, secondaryButton, subtitleClass } from "./reading-ui";

const copy = reading.steps.reveal;

export function RevealStep({
  drawn, flipped, reduced, onFlip, onNext,
}: {
  drawn: DrawnCard[];
  flipped: boolean[];
  reduced: boolean;
  onFlip: (index: number) => void;
  onNext: () => void;
}) {
  const timers = useRef<number[]>([]);
  const present = useIsPresent();
  const allFlipped = flipped.every(Boolean);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), [present]);

  function revealAll() {
    if (allFlipped || timers.current.length) return;
    const remaining = flipped.flatMap((faceUp, index) => faceUp ? [] : [index]);
    remaining.forEach((index, order) => {
      if (reduced || order === 0) onFlip(index);
      else timers.current.push(window.setTimeout(() => onFlip(index), order * 350));
    });
  }

  return (
    <>
      <p className={subtitleClass}>{copy.tapToFlip}</p>
      <div className="mx-auto mt-8 flex max-w-3xl items-start justify-center gap-2 sm:gap-6">
        {drawn.map(({ card, position, reversed }, index) => {
          const faceUp = flipped[index];
          const orientation = reading.orientation[reversed ? "reversed" : "upright"];
          return (
            <div key={position} className="w-48 min-w-0">
              <p className="mb-2 text-sm text-violet-300">{positions[position].label}</p>
              <button
                type="button"
                onClick={() => { if (!faceUp) onFlip(index); }}
                aria-label={faceUp ? `${positions[position].label} · ${card.nameTh} · ${orientation}` : `${positions[position].label} · ${copy.tapToFlip}`}
                aria-disabled={faceUp}
                className={`block w-full rounded-[8px] ${focusRing}`}
              >
                <TarotCard card={card} reversed={reversed} flipped={faceUp} glow={faceUp} sizes="(min-width: 640px) 192px, 52vw" />
              </button>
              <div aria-live="polite" aria-atomic="true">
                {faceUp && (
                  <motion.div
                    className="mt-3 space-y-1 wrap-break-word"
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduced ? 0 : 0.35, duration: reduced ? 0 : 0.45, ease: easeExpo }}
                  >
                    <p className="font-display leading-snug text-bone-50 sm:text-xl">{card.nameTh}</p>
                    <p lang="en" className="font-gothic text-lg leading-tight text-violet-300 sm:text-2xl">{card.nameEn}</p>
                    <span className={orientationChip}>{orientation}</span>
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={revealAll}
          aria-disabled={allFlipped}
          className={`${secondaryButton} aria-disabled:opacity-60`}
        >
          {copy.revealAll}
        </button>
        {allFlipped && (
          <motion.button
            type="button"
            className={primaryButton}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.45, ease: easeExpo }}
            onClick={onNext}
          >
            {reading.next}
          </motion.button>
        )}
      </div>
      <p role="status" className="sr-only">{allFlipped ? reading.next : ""}</p>
    </>
  );
}
