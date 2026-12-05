"use client";

import { motion, useMotionValue, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef, type FocusEvent, type ReactNode } from "react";

import styles from "./services.module.css";

const pinQuery = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";
const focusGutter = 4;
type RailStyle = MotionStyle & Record<"--service-track-x" | "--service-photo-x", MotionValue<string>>;

export function ServiceRail({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const layout = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const travel = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * travel.get());
  const trackX = useTransform(x, (value) => `${value}px`);
  const photoX = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);
  const railStyle: RailStyle = { "--service-track-x": trackX, "--service-photo-x": photoX };

  useLayoutEffect(() => {
    const viewport = frame.current;
    const row = track.current;
    if (!viewport || !row) return;

    const measure = () => travel.set(Math.max(0, row.offsetWidth - viewport.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(row);
    return () => observer.disconnect();
  }, [travel]);

  function revealFocusedCard(event: FocusEvent<HTMLDivElement>) {
    const wrapper = scene.current;
    const sticky = layout.current;
    const viewport = frame.current;
    const card = event.target.closest<HTMLElement>("[data-service-card]");
    const distance = travel.get();
    if (!wrapper || !sticky || !viewport || !card || !distance || !window.matchMedia(pinQuery).matches) return;

    const left = card.offsetLeft + x.get();
    const right = left + card.offsetWidth;
    if (left >= focusGutter && right <= viewport.clientWidth - focusGutter) return;

    // Move the page scroll that controls the rail so the focused link stays visible.
    const center = (viewport.clientWidth - card.offsetWidth) / 2;
    const progress = Math.min(1, Math.max(0, (card.offsetLeft - center) / distance));
    const start = wrapper.getBoundingClientRect().top + window.scrollY;
    const scrollRange = wrapper.offsetHeight - sticky.offsetHeight;
    window.scrollTo({ top: start + progress * scrollRange, behavior: "instant" });
  }

  return (
    <div ref={scene} className={styles.scene}>
      <div ref={layout} className={`${styles.layout} mx-auto grid max-w-6xl gap-8 px-5 py-16 md:px-10 md:py-24`}>
        <div className="min-w-0">{heading}</div>
        <div
          ref={frame}
          onFocusCapture={revealFocusedCard}
          data-lenis-prevent-horizontal
          className={`${styles.viewport} min-w-0 snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-px-1.5`}
        >
          <motion.div
            ref={track}
            style={railStyle}
            className={`${styles.track} relative flex w-max gap-4 p-1.5 md:gap-6`}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
