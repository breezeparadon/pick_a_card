"use client";

import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { PLANET_COLORS, PLANET_NAMES, ROLE_INFO, ROLE_ORDER, WEEKDAY_NAMES } from "@/content/colors";
import { Phrase } from "@/components/shared/phrase";
import { colorsPage } from "@/content/site";
import type { LuckyColor } from "@/content/types";
import { taksaFor, WEEKDAY_PLANET, zonedDate } from "@/lib/taksa/taksa";
import styles from "./colors-app.module.css";

const colorRoles = ROLE_ORDER.filter((role) => role !== "kalakini");
const ease = [0.16, 1, 0.3, 1] as const;
const focusClass = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950";

function Swatches({ colors, avoid, featured, reduceMotion }: {
  colors: LuckyColor[];
  avoid?: boolean;
  featured?: boolean;
  reduceMotion: boolean | null;
}) {
  const isPresent = useIsPresent();
  const [activeName, setActiveName] = useState<string | null>(null);

  return colors.map(({ name, hex }, index) => (
    <motion.li
      key={name}
      aria-hidden={!isPresent || undefined}
      className="min-w-0"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.05, ease }}
    >
      <button
        type="button"
        aria-label={name}
        aria-pressed={activeName === name}
        tabIndex={isPresent ? undefined : -1}
        onClick={() => setActiveName(activeName === name ? null : name)}
        className={`group block w-full rounded-[8px] text-start md:hidden ${focusClass}`}
        style={{ "--swatch-color": hex } as CSSProperties}
      >
        <span aria-hidden="true" className={`${styles.swatch} ${styles.touchSwatch} block ${featured ? "h-24 sm:h-28" : "h-16"}`}>
          {avoid && (
            <svg className={styles.crossedSparkle} viewBox="0 0 24 24">
              <path fill="currentColor" d="M12 0c1.5 8.2 3.8 10.5 12 12-8.2 1.5-10.5 3.8-12 12C10.5 15.8 8.2 13.5 0 12 8.2 10.5 10.5 8.2 12 0Z" />
              <path d="m4 20 16-16" fill="none" stroke="var(--swatch-color)" strokeWidth="2" />
            </svg>
          )}
        </span>
        <span aria-hidden="true" className="mt-2 block text-sm leading-relaxed text-bone-50 opacity-0 group-aria-pressed:opacity-100">{name}</span>
      </button>
      <div
        aria-hidden="true"
        className={`${styles.swatch} ${avoid ? styles.strike : ""} hidden md:block ${featured ? "h-24 sm:h-28" : "h-16"}`}
        style={{ backgroundColor: hex }}
      />
      <p className="mt-2 hidden text-sm leading-relaxed text-bone-50 md:block">{name}</p>
    </motion.li>
  ));
}

function SwatchGroup({ weekday, colors, avoid, featured, reduceMotion }: {
  weekday: number;
  colors: LuckyColor[];
  avoid?: boolean;
  featured?: boolean;
  reduceMotion: boolean | null;
}) {
  return (
    <div className={`relative ${avoid ? "max-w-xs" : ""}`}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.ul key={weekday} className="grid w-full auto-cols-fr grid-flow-col gap-3">
          <Swatches colors={colors} avoid={avoid} featured={featured} reduceMotion={reduceMotion} />
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}

export function ColorsApp() {
  const [today, setToday] = useState<number | null>(null);
  const [chosenDay, setChosenDay] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const reduceMotion = useReducedMotion();
  const selectedDay = chosenDay ?? today;
  const roles = selectedDay === null ? null : taksaFor(WEEKDAY_PLANET[selectedDay]);
  const panelId = `${id}-board`;

  useEffect(() => {
    const frame = requestAnimationFrame(() => setToday(zonedDate(new Date()).weekday));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (selectedDay === null || !window.matchMedia("(width < 48rem)").matches) return;
    const tab = tabRefs.current[selectedDay];
    const rail = tab?.parentElement;
    if (!tab || !rail) return;

    const behavior = reduceMotion ? "instant" : "smooth";
    const chip = tab.getBoundingClientRect();
    const track = rail.getBoundingClientRect();
    if (chip.top >= 0 && chip.bottom <= window.innerHeight) {
      tab.scrollIntoView({ inline: "center", block: "nearest", behavior });
    } else {
      rail.scrollBy({ left: chip.left - track.left + (chip.width - track.width) / 2, behavior });
    }
  }, [selectedDay, reduceMotion]);

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, day: number) {
    const count = WEEKDAY_NAMES.length;
    let nextDay: number;

    switch (event.key) {
      case "ArrowLeft":
        nextDay = (day + count - 1) % count;
        break;
      case "ArrowRight":
        nextDay = (day + 1) % count;
        break;
      case "Home":
        nextDay = 0;
        break;
      case "End":
        nextDay = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setChosenDay(nextDay);
    tabRefs.current[nextDay]?.focus({ preventScroll: window.matchMedia("(width < 48rem)").matches });
  }

  return (
    <div className="mx-auto max-w-6xl px-3 pt-28 pb-16 sm:px-6 md:pt-36 lg:px-10">
      <header className="max-w-3xl px-2 sm:px-0">
        <p className="mb-4 text-sm font-semibold text-violet-300">{colorsPage.eyebrow}</p>
        <h1 className="font-display text-[clamp(2rem,8vw,3rem)] leading-tight text-bone-50 md:text-7xl">
          <Phrase text={colorsPage.title} />
        </h1>
        <p className="mt-5 max-w-xl leading-relaxed text-bone-300 md:text-lg">{colorsPage.subtitle}</p>
        <p role="status" className="mt-5 text-sm font-semibold leading-relaxed text-candy-200">
          {today === null ? colorsPage.loading : colorsPage.planetLabel(PLANET_NAMES[WEEKDAY_PLANET[today]])}
        </p>
      </header>

      <div
        role="tablist"
        aria-label={colorsPage.dayPickerLabel}
        className="mt-9 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain p-1 [scrollbar-width:none] sm:mt-12 md:grid md:grid-cols-7 md:gap-0 md:border-y md:border-night-700 md:p-0"
      >
        {WEEKDAY_NAMES.map((name, day) => {
          const isSelected = selectedDay === day;
          const isToday = today === day;
          return (
            <button
              key={name}
              ref={(node) => { tabRefs.current[day] = node; }}
              type="button"
              role="tab"
              id={`${id}-day-${day}`}
              aria-selected={isSelected}
              aria-controls={panelId}
              aria-label={isToday ? `${name} ${colorsPage.todayBadge}` : name}
              tabIndex={day === (selectedDay ?? 0) ? 0 : -1}
              onClick={() => setChosenDay(day)}
              onKeyDown={(event) => handleTabKey(event, day)}
              className={`relative isolate flex min-h-11 shrink-0 snap-center items-center justify-center whitespace-nowrap text-sm leading-relaxed max-md:rounded-full max-md:border max-md:border-night-700 max-md:px-4 motion-safe:max-md:active:scale-[0.97] md:min-h-16 md:flex-col md:gap-0.5 md:py-2 md:text-base ${focusClass} ${isSelected ? "text-night-950 md:bg-night-800 md:text-bone-50" : "bg-night-900 text-bone-300 hover:text-bone-50 md:bg-transparent md:hover:bg-night-900"}`}
            >
              <span className="relative">{name.replace(/^วัน/, "")}</span>
              <span aria-hidden="true" className="relative hidden min-h-4 md:block text-[0.625rem] leading-4 text-candy-200">
                {isToday ? colorsPage.todayBadge : null}
              </span>
              {isSelected && (
                <motion.span
                  aria-hidden="true"
                  layoutId={`${id}-selection`}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-candy-400 md:top-auto md:h-0.5 md:rounded-none"
                  transition={{ layout: { duration: reduceMotion ? 0 : 0.5, ease } }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={selectedDay === null ? undefined : `${id}-day-${selectedDay}`}
        aria-busy={selectedDay === null}
        tabIndex={selectedDay === null ? undefined : 0}
        className={`mt-8 ${focusClass}`}
      >
        {roles && selectedDay !== null && (
          <>
            <div className="grid gap-x-5 gap-y-6 md:grid-cols-6">
              {colorRoles.map((role) => {
                const { name, label, body } = ROLE_INFO[role];
                const featured = role === "si" || role === "det";
                return (
                  <section
                    key={role}
                    className={`${styles.sectionReveal} min-w-0 border-t bg-night-900 px-4 py-5 sm:px-6 ${featured ? "border-violet-300/60 md:col-span-3" : "border-night-700 md:col-span-2"}`}
                  >
                    <p className="font-display text-xs leading-relaxed text-violet-300">{name}</p>
                    <h2 className={`mt-2 font-display leading-tight text-bone-50 ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}><Phrase text={label} /></h2>
                    <p className="mt-2 text-sm leading-relaxed text-bone-300">{body}</p>
                    <div className="mt-4">
                      <SwatchGroup
                        weekday={selectedDay}
                        colors={PLANET_COLORS[roles[role]]}
                        featured={featured}
                        reduceMotion={reduceMotion}
                      />
                    </div>
                  </section>
                );
              })}
            </div>

            <section className={`${styles.sectionReveal} mt-8 grid items-center gap-4 border border-dashed border-violet-300/50 bg-night-900 px-4 py-5 sm:grid-cols-2 sm:px-6`}>
              <div>
                <p className="font-display text-xs leading-relaxed text-violet-300">{ROLE_INFO.kalakini.name}</p>
                <h2 className="mt-2 font-display text-xl text-bone-50"><Phrase text={colorsPage.avoidTitle} /></h2>
                <p className="mt-2 text-sm leading-relaxed text-bone-300">{ROLE_INFO.kalakini.body}</p>
              </div>
              <SwatchGroup weekday={selectedDay} colors={PLANET_COLORS[roles.kalakini]} avoid reduceMotion={reduceMotion} />
            </section>
          </>
        )}
      </div>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-night-700 px-2 pt-4 sm:px-0">
        <p className="text-sm leading-relaxed text-bone-300">{colorsPage.note}</p>
        <Link
          href="/daily"
          className={`inline-flex min-h-11 items-center text-sm text-violet-300 underline underline-offset-4 hover:text-bone-50 ${focusClass}`}
        >
          {colorsPage.toDaily}
        </Link>
      </footer>
    </div>
  );
}
