"use client";

import { Phrase } from "@/components/shared/phrase";
import { AnimatePresence, motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { easeExpo, focusRing, primaryButton } from "@/components/reading/reading-ui";
import { getStick } from "@/content/siamsi/sticks";
import { siamsi } from "@/content/site";
import { CylinderArtwork, CylinderStick } from "./cylinder-art";
import { FallenStick } from "./fallen-stick";
import { FortuneSlip } from "./fortune-slip";
import styles from "./siamsi.module.css";
import { useShake } from "./use-shake";

const copy = siamsi.shake;
const stickCount = 14;
const textButton = `min-h-11 rounded-full px-3 text-violet-300 underline underline-offset-4 hover:text-candy-200 ${focusRing}`;

function RattlingStick({ index, phase }: { index: number; phase: MotionValue<number> }) {
  const offset = index * 2.4;
  const y = useTransform(phase, (value) => value ? -(2 + 12 * Math.abs(Math.sin(value + offset))) : 0);
  const rotate = useTransform(phase, (value) => value ? 3 * Math.cos(value + offset) : 0);
  return (
    <motion.g style={{ y, rotate, transformOrigin: "50% 65%", transformBox: "fill-box" }}>
      <CylinderStick index={index} count={stickCount} />
    </motion.g>
  );
}

export function SiamsiApp() {
  const reduced = !!useReducedMotion();
  const shake = useShake(reduced);
  const { phase } = shake;
  const number = "number" in phase ? phase.number : undefined;
  const cylinder = useRef<HTMLButtonElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const returning = useRef(false);

  useEffect(() => {
    if (phase.step === "fallen") openButton.current?.focus({ preventScroll: true });
    if (phase.step === "idle" && returning.current) {
      returning.current = false;
      cylinder.current?.focus();
    }
  }, [phase.step]);

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 pt-28 pb-16 text-center sm:px-6">
      <header className={styles.intro}>
        <div><p className="font-semibold text-violet-300">{siamsi.intro.eyebrow}</p></div>
        <div><h1 className="mt-2 pb-1 font-display text-[clamp(2rem,8vw,3rem)] leading-tight text-candy-gradient md:text-7xl"><Phrase text={siamsi.intro.title} /></h1></div>
        <div><p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-bone-300 md:text-lg">{siamsi.intro.subtitle}</p></div>
      </header>

      <div className={`${styles.arrival} relative mx-auto mt-8 h-[min(55vw,310px)] w-full max-w-sm`}>
        <div aria-hidden="true" className={`${styles.glow} pointer-events-none absolute inset-x-[8%] -bottom-4 h-[38%] rounded-full bg-moon-glow`} />
        <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-1 mx-auto w-[min(52vw,270px)]" viewBox="0 0 180 42" fill="none">
          <ellipse cx="90" cy="21" rx="83" ry="16" stroke="var(--color-violet-300)" opacity=".4" />
          <motion.ellipse
            cx="90" cy="21" rx="83" ry="16"
            stroke="var(--color-candy-400)" strokeWidth="2.5" strokeLinecap="round"
            style={{ pathLength: shake.progress, opacity: shake.progress }}
          />
        </svg>
        <button
          {...shake.controls}
          ref={cylinder}
          type="button"
          aria-label={copy.cylinderLabel}
          disabled={number !== undefined}
          className={`relative mx-auto block h-full w-[min(48vw,245px)] touch-none select-none rounded-3xl ${focusRing}`}
        >
          <motion.div aria-hidden="true" className="pointer-events-none mx-auto h-full" style={{ rotate: shake.rotation, x: shake.x, y: shake.y, originY: 0.94 }}>
            <CylinderArtwork className="mx-auto block h-full w-auto overflow-visible max-md:max-w-full">
              {Array.from({ length: stickCount }, (_, index) => <RattlingStick key={index} index={index} phase={shake.rattle} />)}
            </CylinderArtwork>
          </motion.div>
        </button>
        <AnimatePresence>
          {"number" in phase && (
            <FallenStick key={phase.round} number={phase.number} quick={phase.quick} reduced={reduced} open={phase.step === "open"} onOpen={shake.open} />
          )}
        </AnimatePresence>
      </div>

      <div className="relative mt-7">
        <div role="status" aria-live="polite" aria-atomic="true">
          {phase.step === "shaking" && <p className="font-semibold text-candy-200">{copy.shaking}</p>}
          {number !== undefined && <p className="text-candy-200">{copy.fell(number)}</p>}
        </div>
        {phase.step === "idle" && <p className="font-semibold text-bone-50">{copy.hold}</p>}
        {number === undefined && (
          <>
            <p className="hidden text-sm leading-relaxed text-bone-300 [@media(pointer:fine)]:block">{copy.keyboardHint}</p>
            <p className="hidden text-sm leading-relaxed text-bone-300 [@media(pointer:coarse)]:block">
              {shake.showPermission ? (
                <button type="button" className={textButton} onClick={shake.enableMotion}>{copy.enableMotion}</button>
              ) : copy.phone}
            </p>
          </>
        )}
        {phase.step === "fallen" && (
          <motion.button
            type="button"
            ref={openButton}
            className={`mt-3 ${primaryButton}`}
            onClick={shake.open}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0.2 : 0.45, ease: easeExpo }}
          >
            {copy.open}
          </motion.button>
        )}
        <div>
          <button type="button" className={`mt-1 disabled:opacity-50 ${textButton}`} disabled={number !== undefined} onClick={() => shake.draw(true)}>
            {copy.quick}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {phase.step === "open" && (
          <FortuneSlip key={phase.round} number={phase.number} stick={getStick(phase.number)} reduced={reduced} onAgain={() => {
            returning.current = true;
            shake.reset();
          }} />
        )}
      </AnimatePresence>
    </section>
  );
}
