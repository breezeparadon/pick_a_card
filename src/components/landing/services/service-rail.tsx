"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";

import styles from "./services.module.css";

const pinQuery = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";
const mobileQuery = "(width < 768px)";
const focusGutter = 4;
type RailStyle = MotionStyle & Record<"--service-track-x" | "--service-art-x", MotionValue<string>>;
type Slide = { element: HTMLElement; offset: number; width: number };

export function ServiceRail({ heading, children, slideLabels }: {
  heading: ReactNode;
  children: ReactNode;
  slideLabels: string[];
}) {
  const scene = useRef<HTMLDivElement>(null);
  const layout = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const slides = useRef<Slide[]>([]);
  const activeSlide = useRef(0);
  const animateSlides = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const travel = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start start", "end end"] });
  const { scrollX } = useScroll({ container: frame });
  const x = useTransform(() => -scrollYProgress.get() * travel.get());
  const trackX = useTransform(x, (value) => `${value}px`);
  const artX = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);
  const railStyle: RailStyle = { "--service-track-x": trackX, "--service-art-x": artX };

  function updateSlides(position: number) {
    let closest = 0;
    let distance = Infinity;

    slides.current.forEach(({ element, offset, width }, index) => {
      const delta = offset - position;
      if (animateSlides.current) {
        const progress = Math.max(-1, Math.min(1, delta / width));
        element.style.setProperty("--service-offset", String(progress));
      }
      if (Math.abs(delta) < distance) {
        closest = index;
        distance = Math.abs(delta);
      }
    });

    if (activeSlide.current !== closest) {
      activeSlide.current = closest;
      setActiveIndex(closest);
    }
  }

  useMotionValueEvent(scrollX, "change", updateSlides);

  useLayoutEffect(() => {
    const viewport = frame.current;
    const row = track.current;
    if (!viewport || !row) return;

    const mobile = window.matchMedia(mobileQuery);
    const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const measure = () => {
      const viewportWidth = viewport.clientWidth;
      travel.set(Math.max(0, row.offsetWidth - viewportWidth));
      animateSlides.current = motionAllowed.matches;
      slides.current = mobile.matches
        ? Array.from(row.querySelectorAll<HTMLElement>("[data-service-card]"), (element) => ({
          element,
          offset: element.offsetLeft - (viewportWidth - element.offsetWidth) / 2,
          width: element.offsetWidth,
        }))
        : [];
      updateSlides(viewport.scrollLeft);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(row);
    motionAllowed.addEventListener("change", measure);
    mobile.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      motionAllowed.removeEventListener("change", measure);
      mobile.removeEventListener("change", measure);
    };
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
        <div className="-mt-5 flex justify-center md:hidden" role="group" aria-labelledby="services-title">
          {slideLabels.map((label, index) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-current={activeIndex === index ? "true" : undefined}
              className="grid h-11 min-w-6 place-items-center rounded-full px-0.5 focus-visible:ring-2 focus-visible:ring-violet-500"
              onClick={() => {
                const slide = slides.current[index];
                if (slide) frame.current?.scrollTo({ left: slide.offset, behavior: "instant" });
              }}
            >
              <span aria-hidden="true" className={styles.indicator} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
