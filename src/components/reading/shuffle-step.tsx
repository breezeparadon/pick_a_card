import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { CardBack } from "@/components/tarot/card-back";
import { reading } from "@/content/site";
import { easeExpo, secondaryButton, subtitleClass } from "./reading-ui";
import { revealMotion } from "./reveal-motion";

const duration = 2.4;
const times = [0, 0.17, 0.25, 0.34, 0.42, 0.51, 0.59, 0.68, 0.81, 0.94, 1];

export function ShuffleStep({ reduced, onDone }: { reduced: boolean; onDone: () => void }) {
  const [pass, setPass] = useState(0);

  useEffect(() => {
    const doneTimer = window.setTimeout(onDone, reduced ? 0 : duration * 1000);
    const swaps = reduced ? [] : [0.29, 0.46, 0.63, 0.87].map((time, index) =>
      window.setTimeout(() => setPass(index + 1), time * duration * 1000),
    );
    return () => {
      window.clearTimeout(doneTimer);
      swaps.forEach((timer) => window.clearTimeout(timer));
    };
  }, [onDone, reduced]);

  return (
    <>
      <motion.p className={subtitleClass} {...revealMotion(reduced)}>{reading.steps.shuffle.subtitle}</motion.p>
      <div aria-hidden="true" className="relative mx-auto mt-4 grid h-64 max-w-lg place-items-center overflow-clip motion-reduce:invisible">
        {Array.from({ length: 12 }, (_, index) => {
          const direction = index < 6 ? -1 : 1;
          const jitter = (index * 13 % 17) - 8;
          const offset = (index - 5.5) * 11;
          const cut = index >= 6 ? -36 : 4;
          return (
            <motion.div
              key={index}
              className="absolute aspect-[480/820] w-16 shadow-lg shadow-night-950 sm:w-24"
              style={{ zIndex: pass % 2 === 0 ? index : (index % 6) * 2 + (index < 6 ? 1 : 0) }}
              initial={reduced ? false : { x: offset, y: Math.abs(offset) / 4, rotate: offset / 4 }}
              animate={reduced ? { x: 0, y: 0, rotate: 0 } : {
                x: [offset, 0, direction * 120, 0, direction * 120, 0, direction * 120, 0, direction * 28, 0, 0],
                y: [Math.abs(offset) / 4, 0, -10, 0, -10, 0, -10, 0, cut, 0, 0],
                rotate: [offset / 4, 0, jitter, 0, -jitter, 0, jitter, 0, direction * 5, 0, 0],
              }}
              transition={{ duration: reduced ? 0 : duration, times, ease: easeExpo }}
            >
              <CardBack />
            </motion.div>
          );
        })}
      </div>
      <motion.button type="button" className={secondaryButton} onClick={onDone} {...revealMotion(reduced)}>{reading.steps.shuffle.skip}</motion.button>
    </>
  );
}
