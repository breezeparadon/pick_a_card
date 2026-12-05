import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, type Ref } from "react";
import { Phrase } from "@/components/shared/phrase";
import { ROLE_INFO } from "@/content/colors";
import { daily } from "@/content/site";
import type { DailyLevel, LuckyColor } from "@/content/types";
import { DAILY_DETAIL_TOPICS, type dailyReading } from "@/lib/daily/reading";
import styles from "./daily.module.css";

const action = "inline-flex min-h-11 items-center py-2 text-sm leading-relaxed text-violet-300 underline underline-offset-4 hover:text-candy-200 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950";

function MoonMeter({ level, large = false }: { level: DailyLevel; large?: boolean }) {
  const meter = useRef<HTMLDivElement>(null);
  const inView = useInView(meter, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const count = useMotionValue(0);
  const displayedLevel = useTransform(count, (value) => Math.round(value));

  useEffect(() => {
    if (reduced || !window.matchMedia("(width < 48rem)").matches || !inView) return;
    const animation = animate(count, level, { duration: level * 0.12, ease: "linear" });
    return () => animation.stop();
  }, [count, inView, level, reduced]);

  return (
    <div
      ref={meter}
      role="img"
      aria-label={daily.levelLabel(level)}
      data-in-view={inView}
      className={`flex items-center ${large ? "gap-2" : "gap-1"}`}
    >
      <span aria-hidden="true" className={`mr-1 min-w-[1ch] text-center font-gothic leading-none text-candy-200 md:hidden ${large ? "text-3xl" : "text-lg"}`}>
        <motion.span className="motion-reduce:hidden">{displayedLevel}</motion.span>
        <span className="hidden motion-reduce:inline">{level}</span>
      </span>
      {Array.from({ length: 5 }, (_, index) => (
        <svg
          key={index}
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`${large ? "size-8 sm:size-10" : "size-4"} ${index < level ? "text-violet-300/45 md:text-candy-400" : "text-violet-300/45"}`}
        >
          <path
            d="M19.6 16.2A8.9 8.9 0 0 1 8 4.3a8.7 8.7 0 1 0 11.6 11.9Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {index < level && (
            <path
              className={`${styles.moonFill} text-candy-400`}
              style={{ animationDelay: `${index * 75}ms` }}
              d="M19.6 16.2A8.9 8.9 0 0 1 8 4.3a8.7 8.7 0 1 0 11.6 11.9Z"
              fill="currentColor"
            />
          )}
        </svg>
      ))}
    </div>
  );
}

function ColorList({ colors }: { colors: LuckyColor[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
      {colors.map(({ name, hex }) => (
        <li key={name} className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-full border border-bone-50/30" style={{ backgroundColor: hex }} />
          {name}
        </li>
      ))}
    </ul>
  );
}

export function DailyResult({
  reading,
  dateLabel,
  headingRef,
  onChangeBirthDay,
}: {
  reading: ReturnType<typeof dailyReading>;
  dateLabel: string;
  headingRef: Ref<HTMLHeadingElement>;
  onChangeBirthDay: () => void;
}) {
  return (
    <section className="border-t border-violet-300/40">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
        <h2 ref={headingRef} tabIndex={-1} className="font-display text-2xl text-violet-300 focus-visible:outline-violet-500">
          <time dateTime={reading.dateKey}><Phrase text={dateLabel} /></time>
        </h2>
        <button type="button" onClick={onChangeBirthDay} className={action}>{daily.change}</button>
      </div>
      <p className="leading-relaxed text-bone-300">
        {daily.relationLabel} <strong className="text-bone-50">{ROLE_INFO[reading.role].name}</strong>
        {reading.relation && <> · {reading.relation}</>}
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
        <div className="min-w-0">
          <h3 className="mb-2 font-display text-3xl"><Phrase text={daily.overallLabel} /></h3>
          <MoonMeter level={reading.levels.overall} large />
          {reading.texts.overall && <p className="mt-3 leading-relaxed">{reading.texts.overall}</p>}

          <div className="mt-6 max-md:grid max-md:gap-2 md:border-y md:border-night-700">
            {DAILY_DETAIL_TOPICS.map((topic) => (
              <section key={topic} className="grid min-w-0 gap-x-5 gap-y-2 max-md:rounded-[8px] max-md:border-l-2 max-md:border-violet-300/60 max-md:bg-night-900 max-md:px-3 max-md:py-3 md:py-4 md:not-last:border-b md:not-last:border-night-700 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <div>
                  <h3 className="font-display text-lg"><Phrase text={daily.topics[topic]} /></h3>
                  <MoonMeter level={reading.levels[topic]} />
                </div>
                {reading.texts[topic] && <p className="leading-relaxed text-bone-300">{reading.texts[topic]}</p>}
              </section>
            ))}
          </div>

          {reading.advice && (
            <figure className={`${styles.note} mt-8 p-4 sm:p-5 md:border-4 md:border-double md:border-violet-300/40 md:bg-night-900`}>
              <figcaption className="mb-2 font-display text-lg md:text-violet-300"><Phrase text={daily.adviceLabel} /></figcaption>
              <blockquote className="leading-relaxed">{reading.advice}</blockquote>
            </figure>
          )}
        </div>

        <dl className="grid content-start gap-5 border-t border-night-700 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
          <div>
            <dt className="text-sm font-semibold text-violet-300">{daily.luckyNumberLabel}</dt>
            <dd className="mt-1 font-gothic text-6xl leading-none text-candy-200">{reading.luckyNumber}</dd>
          </div>
          <div className="border-t border-night-700 pt-4">
            <dt className="text-sm font-semibold text-violet-300">{daily.luckyTimeLabel}</dt>
            <dd className="mt-2 tabular-nums">{reading.luckyTime}</dd>
          </div>
          <div className="border-t border-night-700 pt-4">
            <dt className="text-sm font-semibold text-violet-300">{daily.luckyColorLabel}</dt>
            <dd><ColorList colors={reading.luckyColors} /></dd>
          </div>
          <div className="border-t border-night-700 pt-4">
            <dt className="text-sm font-semibold text-violet-300">{daily.avoidColorLabel}</dt>
            <dd><ColorList colors={reading.avoidColors} /></dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-6 border-t border-night-700 pt-3">
        <Link href="/colors" className={action}>{daily.toColors}</Link>
        <Link href="/reading" className={action}>{daily.toTarot}</Link>
      </div>
    </section>
  );
}
