import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { easeExpo, focusRing, subtitleClass } from "./reading-ui";

export function ChoiceStep<Option extends string>({
  options, copy, subtitle, reduced, onChoose,
}: {
  options: readonly Option[];
  copy: Record<Option, { label: string; hint: string; emoji?: string }>;
  subtitle: string;
  reduced: boolean;
  onChoose: (option: Option) => void;
}) {
  const [selected, setSelected] = useState<Option>();
  const timeout = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timeout.current), []);

  function choose(option: Option) {
    if (timeout.current !== undefined) return;
    if (reduced) {
      onChoose(option);
      return;
    }
    setSelected(option);
    timeout.current = window.setTimeout(() => onChoose(option), 600);
  }

  return (
    <>
      <p className={subtitleClass}>{subtitle}</p>
      <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2 sm:gap-4">
        {options.map((option, index) => {
          const { label, hint, emoji } = copy[option];
          return (
            <motion.div
              key={option}
              initial={reduced ? false : { y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : index * 0.05, ease: easeExpo }}
              className="motion-reduce:transform-none! motion-reduce:opacity-100!"
            >
              <button
                type="button"
                aria-pressed={selected === option}
                aria-disabled={selected !== undefined && selected !== option}
                onClick={() => choose(option)}
                className={`relative grid h-full w-full gap-2 rounded-3xl border border-night-700 bg-night-800/80 p-5 text-start backdrop-blur hover:border-candy-400 hover:shadow-lg hover:shadow-candy-400/20 focus-visible:border-candy-400 focus-visible:shadow-lg focus-visible:shadow-candy-400/20 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-expo motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1 aria-pressed:border-candy-400 ${focusRing}`}
              >
                {emoji && <span aria-hidden="true" className="text-2xl">{emoji}</span>}
                <span className="font-display text-xl text-bone-50">{label}</span>
                <span className="leading-relaxed text-bone-300">{hint}</span>
                {selected === option && <SparkleBurst />}
              </button>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}

function SparkleBurst() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 text-candy-200 motion-reduce:hidden">
      {Array.from({ length: 6 }, (_, index) => {
        const angle = index * Math.PI / 3;
        return (
          <motion.svg
            key={index} viewBox="0 0 20 20" fill="currentColor"
            className="absolute top-1/2 left-1/2 size-4"
            initial={{ scale: 0 }}
            animate={{ x: Math.cos(angle) * 88, y: Math.sin(angle) * 64, scale: [0, 1, 0], opacity: [1, 1, 0] }}
            transition={{ duration: 0.6, ease: easeExpo }}
          >
            <path d="M10 0Q11 9 20 10Q11 11 10 20Q9 11 0 10Q9 9 10 0Z" />
          </motion.svg>
        );
      })}
    </span>
  );
}
