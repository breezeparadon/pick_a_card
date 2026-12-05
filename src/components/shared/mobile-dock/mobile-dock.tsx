"use client";

import { Layers, Palette, Sparkles, Sun } from "lucide-react";
import {
  animate,
  LayoutGroup,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import Link from "next/link";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { nav, services } from "@/content/site";
import { focusRing } from "../../landing/reading-link";
import glass from "../site-header/glass.module.css";
import styles from "./mobile-dock.module.css";

const liveServices = services.filter(({ status }) => status === "live");
const icons = { cards: Layers, sticks: Sparkles, sun: Sun, palette: Palette };
const spring = { type: "spring", stiffness: 420, damping: 30 } as const;

const DockLink = motion.create(Link);

// Pages mount their own header. Retain the departing tab for the next dock's entrance.
let lastDock: { id: string; index: number } | undefined;

export function MobileDock({ pathname, scrollY }: { pathname: string; scrollY: MotionValue<number> }) {
  const id = useId();
  const reducedMotion = useReducedMotion();
  const activeIndex = liveServices.findIndex(({ href }) => href === pathname);
  const [hidden, setHidden] = useState(false);
  const scrollAnchor = useRef(0);
  const glowOffset = useMotionValue(0);
  const glowX = useTransform(glowOffset, (offset) => `${offset}%`);

  useLayoutEffect(() => {
    const previous = lastDock;
    lastDock = { id, index: activeIndex };
    glowOffset.set(0);

    if (reducedMotion || !previous || previous.id === id || previous.index < 0 || activeIndex < 0) {
      return;
    }

    const distance = (previous.index - activeIndex) * 100;
    glowOffset.set(distance);
    const slide = animate(glowOffset, 0, spring);
    return () => slide.stop();
  }, [activeIndex, glowOffset, id, reducedMotion]);

  useMotionValueEvent(scrollY, "change", (current) => {
    const nearEdge =
      current <= 72 || document.documentElement.scrollHeight - window.innerHeight - current <= 72;

    if (nearEdge) {
      scrollAnchor.current = current;
      if (hidden) setHidden(false);
      return;
    }

    const anchor = scrollAnchor.current;
    scrollAnchor.current = hidden ? Math.max(anchor, current) : Math.min(anchor, current);
    if (hidden ? anchor - current >= 12 : current - anchor >= 12) {
      scrollAnchor.current = current;
      setHidden(!hidden);
    }
  });

  return (
    <nav
      aria-label={nav.servicesLabel}
      data-hidden={hidden}
      className={`${styles.dock} fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 rounded-full p-1.5 md:hidden`}
    >
      <span aria-hidden="true" className={glass.glass} />
      <LayoutGroup id={id}>
        <ul className="relative grid grid-cols-4">
          {liveServices.map(({ key, href, icon, label }, index) => {
            const active = index === activeIndex;
            const Icon = icons[icon];
            return (
              <li key={key} className="relative min-w-0">
                {active && (
                  <motion.span
                    aria-hidden="true"
                    layoutId="active-tab"
                    transition={reducedMotion ? { duration: 0 } : spring}
                    className="pointer-events-none absolute inset-x-0 top-0 grid h-8 place-items-center motion-reduce:transform-none!"
                  >
                    <motion.span
                      style={{ x: glowX }}
                      className="grid w-full place-items-center motion-reduce:transform-none!"
                    >
                      <span className="h-7 w-12 rounded-full bg-linear-to-br from-candy-400/45 to-violet-500/50 shadow-[0_0_16px] shadow-candy-400/30" />
                    </motion.span>
                  </motion.span>
                )}
                <DockLink
                  href={href}
                  aria-current={active ? "page" : undefined}
                  tabIndex={0}
                  whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                  transition={spring}
                  className={`relative flex min-h-12 flex-col items-center justify-center gap-1 rounded-full text-xs font-semibold whitespace-nowrap motion-reduce:transform-none! ${focusRing} ${active ? "text-bone-50" : "text-bone-300"}`}
                >
                  <span className="relative">
                    <Icon aria-hidden="true" className="size-5" />
                    {active && (
                      <svg
                        aria-hidden="true"
                        className={`${styles.sparkle} absolute -top-1 -right-2 size-2 fill-candy-200`}
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 0c1.5 8.2 3.8 10.5 12 12-8.2 1.5-10.5 3.8-12 12C10.5 15.8 8.2 13.5 0 12 8.2 10.5 10.5 8.2 12 0Z" />
                      </svg>
                    )}
                  </span>
                  {label}
                </DockLink>
              </li>
            );
          })}
        </ul>
      </LayoutGroup>
    </nav>
  );
}
