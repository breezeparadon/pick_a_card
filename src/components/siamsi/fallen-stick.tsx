import { motion, useAnimate, useIsPresent, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";
import { focusRing } from "@/components/reading/reading-ui";
import { siamsi } from "@/content/site";
import { revealBlur } from "./reveal";

const fadeIn = { duration: 0.14 };

export function FallenStick({ number, quick, reduced, open, onOpen }: {
  number: number;
  quick: boolean;
  reduced: boolean;
  open: boolean;
  onOpen: () => void;
}) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const present = useIsPresent();
  const instant = quick || reduced;
  const blur = useMotionValue(instant ? 0 : revealBlur);
  const filter = useTransform(blur, (value) => value > 0 ? `blur(${value}px)` : "none");

  useEffect(() => {
    const sequence = instant
      ? animate(scope.current, { opacity: [0, 1] }, { duration: 0.2 })
      : animate([
          [scope.current, { y: ["-108%", "-168%"], opacity: [0, 1] }, { type: "spring", visualDuration: 0.5, bounce: 0, opacity: fadeIn }],
          [blur, [revealBlur, 0], { ...fadeIn, at: "<" }],
          [scope.current, { y: "0%", x: 32, rotate: 78 }, { at: 0.5, type: "spring", visualDuration: 0.48, bounce: 0.2 }],
        ]);
    return () => sequence.stop();
  }, [animate, blur, instant, scope]);

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-10"
      exit={{ opacity: 0, y: reduced ? 0 : -112, rotate: reduced ? 0 : -32, scale: reduced ? 1 : 0.68 }}
      transition={reduced ? { duration: 0.2 } : { type: "spring", stiffness: 180, damping: 24 }}
    >
      <div className="absolute -bottom-[15%] left-1/2 h-1/2 w-11 -translate-x-1/2">
        <motion.div
          ref={scope}
          className="size-full motion-reduce:filter-none!"
          style={{ filter: instant ? "none" : filter }}
          initial={{ opacity: 0, x: instant ? 32 : 0, y: instant ? "0%" : "-108%", rotate: instant ? 78 : 0 }}
        >
          <button
            type="button"
            aria-label={siamsi.shake.open}
            disabled={open || !present}
            className={`pointer-events-auto relative grid size-full min-h-11 place-items-center rounded-full disabled:pointer-events-none ${focusRing}`}
            onClick={onOpen}
          >
            <span aria-hidden="true" className="flex h-full w-[31%] items-center justify-center overflow-hidden rounded-full bg-bone-50 font-gothic text-night-950 shadow-md shadow-night-950/60 sm:text-lg">
              <span className="absolute top-0 h-[20%] w-[31%] rounded-t-full bg-candy-400" />
              <span className="-rotate-[78deg]">{number}</span>
            </span>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
