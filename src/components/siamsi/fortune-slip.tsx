import { Phrase } from "@/components/shared/phrase";
import Link from "next/link";
import { motion, useIsPresent } from "motion/react";
import { useEffect, useRef } from "react";
import { siamsi } from "@/content/site";
import { SIAMSI_TOPICS, type SiamsiLevel, type SiamsiStick } from "@/content/types";
import { easeExpo } from "@/components/reading/reading-ui";
import { revealEnd, revealStart } from "./reveal";
import styles from "./siamsi.module.css";

const copy = siamsi.result;
const rolled = "inset(0% 0% 100% 0%)";
const unrolled = "inset(0% 0% 0% 0%)";
const stampColors: Record<SiamsiLevel, string> = {
  excellent: "bg-candy-400 border-candy-400",
  good: "bg-candy-200 border-candy-400",
  fair: "bg-violet-300 border-violet-500",
  caution: "bg-blood-400 border-blood-400",
};
const slipButton = "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2 font-semibold focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bone-50";

export function FortuneSlip({ number, stick, reduced, onAgain }: {
  number: number;
  stick?: SiamsiStick;
  reduced: boolean;
  onAgain: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const present = useIsPresent();
  const rollDuration = reduced ? 0.2 : 0.9;
  const transition = { duration: rollDuration, ease: easeExpo };

  useEffect(() => {
    if (present) heading.current?.focus();
  }, [present]);

  return (
    <div inert={!present} className="relative mx-auto mt-8 w-full min-w-0 max-w-3xl text-left">
      <motion.article
        className={`${styles.paper} rounded-2xl border-4 border-double border-violet-300 p-4 text-base leading-relaxed max-md:wrap-anywhere text-night-800 sm:p-8`}
        initial={{ clipPath: reduced ? unrolled : rolled, opacity: reduced ? 0 : 1 }}
        animate={{ clipPath: unrolled, opacity: 1 }}
        exit={{ clipPath: reduced ? unrolled : rolled, opacity: reduced ? 0 : 1 }}
        transition={transition}
      >
        <header className="text-center">
          <span aria-hidden="true" className="mx-auto mb-3 grid size-9 place-items-center rounded-full bg-candy-400 text-night-950">
            <svg viewBox="0 0 20 20" className="size-5" fill="currentColor">
              <path d="M12 2a8 8 0 1 0 6 12A8 8 0 0 1 12 2Z" />
            </svg>
          </span>
          <h2 ref={heading} tabIndex={-1} className="scroll-mt-28 font-display text-[clamp(1rem,5vw,1.5rem)] text-night-950 outline-none md:text-4xl">
            <span className={stick ? "mb-2 block text-lg" : undefined}><Phrase text={copy.number(number)} /></span>
            {stick && <Phrase text={stick.title} />}
          </h2>
          {stick && (
            <motion.p
              className={`mt-3 inline-block rounded-md border px-3 py-1 text-[0.9375rem] font-semibold md:text-sm text-night-950 ${stampColors[stick.level]}`}
              initial={{ opacity: 0, rotate: reduced ? -8 : -18, scale: reduced ? 1 : 1.6 }}
              animate={{ opacity: 1, rotate: -8, scale: 1 }}
              transition={reduced ? { duration: 0.2 } : { type: "spring", stiffness: 260, damping: 24, delay: 0.68 }}
            >
              <span className="sr-only">{copy.levelLabel} </span>{siamsi.levels[stick.level].label}
            </motion.p>
          )}
        </header>
        {stick && (
          <>
            <section className="my-7 border-y border-violet-300 py-5 text-center">
              <h3 className="mb-2 font-display text-xl text-night-950"><Phrase text={copy.verseLabel} /></h3>
              {stick.verse.map((line, index) => (
                <motion.p
                  key={index}
                  className="my-1"
                  initial={revealStart(16, reduced)}
                  animate={revealEnd}
                  transition={{ duration: reduced ? 0.2 : 0.45, delay: reduced ? 0 : 0.7 + index * 0.12, ease: easeExpo }}
                >
                  {line}
                </motion.p>
              ))}
            </section>
            <section>
              <h3 className="mb-3 font-display text-xl text-night-950"><Phrase text={copy.topicsLabel} /></h3>
              <dl className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {SIAMSI_TOPICS.map((topic, index) => (
                  <motion.div
                    key={topic}
                    className="min-w-0 rounded-xl border border-violet-300 bg-bone-50/60 p-4 wrap-anywhere"
                    initial={revealStart(16, reduced)}
                    whileInView={revealEnd}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: reduced ? 0.2 : 0.5, delay: reduced ? 0 : index * 0.07, ease: easeExpo }}
                  >
                    <dt className="mb-1 font-semibold text-night-950">{siamsi.topics[topic]}</dt>
                    <dd>{stick.topics[topic]}</dd>
                  </motion.div>
                ))}
              </dl>
            </section>
            <motion.section
              className="mt-5 rounded-xl border border-candy-400 bg-candy-200/40 p-4 wrap-anywhere"
              initial={revealStart(16, reduced)}
              whileInView={revealEnd}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: reduced ? 0.2 : 0.5, delay: reduced ? 0 : 0.5, ease: easeExpo }}
            >
              <h3 className="mb-1 flex items-center gap-2 font-display text-xl text-night-950">
                <svg aria-hidden="true" className="size-4 shrink-0 text-night-700" viewBox="0 0 16 16" fill="currentColor">
                  <path d="m8 0 1.7 6.3L16 8 9.7 9.7 8 16 6.3 9.7 0 8l6.3-1.7Z" />
                </svg>
                <Phrase text={copy.adviceLabel} />
              </h3>
              <p>{stick.advice}</p>
            </motion.section>
          </>
        )}
        <footer className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" className={`${slipButton} bg-candy-400 text-night-950 hover:bg-candy-200`} onClick={onAgain}>
            {copy.again}
          </button>
          <Link href="/reading" className={`${slipButton} border border-night-700 text-night-950 hover:bg-violet-300`}>
            {copy.toTarot}
          </Link>
        </footer>
      </motion.article>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
        <motion.div
          className="size-full"
          initial={{ y: "0%", opacity: reduced ? 0 : 1 }}
          animate={{ y: reduced ? "0%" : "100%", opacity: 0 }}
          exit={{ y: "0%", opacity: reduced ? 0 : 1 }}
          transition={{ y: transition, opacity: { duration: reduced ? 0 : 0.9 } }}
        >
          <div className="h-3 -translate-y-1/2 rounded-full border border-violet-300 bg-linear-to-b from-bone-50 to-bone-300" />
        </motion.div>
      </div>
    </div>
  );
}
