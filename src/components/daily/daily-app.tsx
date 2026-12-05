"use client";

import { useEffect, useRef, useState } from "react";
import { BIRTH_DAYS, BIRTH_DAY_NAMES, PLANET_COLORS, WEEKDAY_NAMES } from "@/content/colors";
import { Phrase } from "@/components/shared/phrase";
import { daily } from "@/content/site";
import type { BirthDay } from "@/content/types";
import { dailyReading } from "@/lib/daily/reading";
import { BIRTH_DAY_PLANET, zonedDate } from "@/lib/taksa/taksa";
import { DailyResult } from "./daily-result";

const STORAGE_KEY = "pac_birthday";

function savedBirthDay() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return BIRTH_DAYS.find((day) => day === saved) ?? null;
  } catch {
    return null;
  }
}

export function DailyApp() {
  const [birthDay, setBirthDay] = useState<BirthDay | null>(null);
  const [today, setToday] = useState<string | null>(null);
  const firstOption = useRef<HTMLInputElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    let midnightTimer: number;
    function refreshDate() {
      window.clearTimeout(midnightTimer);
      const now = new Date();
      const { key } = zonedDate(now);
      setToday(key);
      // Bangkok midnight at the start of this date, plus one day.
      const nextMidnight = Date.parse(key + "T00:00:00+07:00") + 86_400_000;
      midnightTimer = window.setTimeout(refreshDate, nextMidnight - now.getTime());
    }

    const frame = window.requestAnimationFrame(() => {
      setBirthDay(savedBirthDay());
      refreshDate();
      window.addEventListener("focus", refreshDate);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(midnightTimer);
      window.removeEventListener("focus", refreshDate);
    };
  }, []);

  const reading = birthDay && today
    ? dailyReading(birthDay, new Date(today + "T00:00:00+07:00"))
    : null;
  const showResult = reading !== null;
  const dateLabel = reading
    ? daily.todayLabel(WEEKDAY_NAMES[reading.weekday], longDateFormat.format(new Date(reading.dateKey)))
    : "";

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    if (showResult) resultHeading.current?.focus();
    else firstOption.current?.focus();
  }, [showResult]);

  function chooseBirthDay(day: BirthDay | null) {
    try {
      if (day === null) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, day);
    } catch {
      // The picker still works when storage is unavailable.
    }
    moveFocus.current = true;
    setBirthDay(day);
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-28 pb-16 sm:px-6">
      <header className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold text-violet-300">{daily.eyebrow}</p>
        <h1 className="mt-3 font-display text-[clamp(2rem,8vw,3rem)] leading-tight md:text-7xl"><Phrase text={daily.title} /></h1>
        <p className="mt-4 leading-relaxed text-bone-300 md:text-lg">{daily.subtitle}</p>
      </header>

      {!showResult && (
        <fieldset disabled={!today} aria-describedby="daily-wednesday-hint daily-pick-hint" className="min-w-0 border-t border-night-700">
          <legend className="pr-4 font-display text-2xl"><Phrase text={daily.pickLabel} /></legend>
          <p id="daily-wednesday-hint" className="mt-4 mb-3 text-sm leading-relaxed text-violet-300">{daily.wedNightHint}</p>
          <div className="flex snap-x snap-mandatory gap-2 max-md:overflow-x-auto max-md:overscroll-x-contain max-md:p-1 [scrollbar-width:none] md:grid md:grid-cols-4">
            {BIRTH_DAYS.map((day, index) => (
              <label key={day} className="relative min-w-0 shrink-0 snap-center cursor-pointer has-disabled:cursor-wait">
                <input
                  ref={index === 0 ? firstOption : undefined}
                  type="radio"
                  name="pac_birthday"
                  value={day}
                  checked={birthDay === day}
                  onChange={() => chooseBirthDay(day)}
                  className="peer sr-only"
                />
                <span className="flex min-h-11 items-center gap-2 border border-night-700 bg-night-900 px-3 py-2 text-sm leading-relaxed max-md:rounded-full max-md:whitespace-nowrap max-md:px-4 max-md:peer-checked:bg-candy-400 max-md:peer-checked:text-night-950 motion-safe:max-md:active:scale-[0.97] md:min-h-14 peer-enabled:hover:border-violet-300 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-500 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-night-950">
                  <span
                    aria-hidden="true"
                    className="size-2.5 shrink-0 rounded-full border border-bone-50/30"
                    style={{ backgroundColor: PLANET_COLORS[BIRTH_DAY_PLANET[day]][0].hex }}
                  />
                  {BIRTH_DAY_NAMES[day]}
                </span>
              </label>
            ))}
          </div>
          <p id="daily-pick-hint" className="mt-4 text-sm leading-relaxed text-bone-300">{daily.pickHint}</p>
        </fieldset>
      )}

      <div role="status" className={today ? "sr-only" : "mt-8"}>
        {dateLabel || (!today && (
          <>
            <p className="text-sm text-bone-300">{daily.loading}</p>
            <div aria-hidden="true" className="mt-3 h-2 w-36 bg-night-700 motion-safe:animate-pulse" />
          </>
        ))}
      </div>

      {reading && (
        <DailyResult
          key={reading.dateKey}
          reading={reading}
          dateLabel={dateLabel}
          headingRef={resultHeading}
          onChangeBirthDay={() => chooseBirthDay(null)}
        />
      )}
    </section>
  );
}

const longDateFormat = new Intl.DateTimeFormat("th-TH", { dateStyle: "long", timeZone: "UTC" });
