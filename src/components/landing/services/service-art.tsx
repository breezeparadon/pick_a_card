import Image from "next/image";

import { CylinderArtwork, CylinderStick } from "@/components/siamsi/cylinder-art";
import { getCard } from "@/content/cards";
import type { ServiceKey } from "@/content/types";
import styles from "./services.module.css";

const fan = [
  { id: "major-17", placement: "-translate-x-[66%] translate-y-[9%] -rotate-12" },
  { id: "major-02", placement: "translate-x-[66%] translate-y-[9%] rotate-12" },
  { id: "major-19", placement: "-rotate-2" },
] as const;

// Each face is 30% of the service tile width in both rail layouts.
const faceSizes =
  "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference) min(9.6vw, 14.4svh, 7.5rem), min(23.4vw, 7.2rem)";

const swatches = [
  { x: 36, y: 86, color: "var(--color-night-700)" },
  { x: 56, y: 62, color: "var(--color-violet-500)" },
  { x: 83, y: 46, color: "var(--color-violet-300)" },
  { x: 114, y: 41, color: "var(--color-bone-50)" },
  { x: 145, y: 46, color: "var(--color-candy-200)" },
  { x: 172, y: 62, color: "var(--color-candy-400)" },
  { x: 192, y: 86, color: "var(--color-bone-300)" },
];

const STICKS = 9;

/** Siamsi: the cylinder rocks from its base, the sticks rattle inside, then one lucky stick jumps out. */
function SiamsiArt() {
  return (
    <div className={`${styles.rock} col-start-1 row-start-1 grid h-[88%] w-[54%] place-items-center`}>
      <CylinderArtwork className="size-full overflow-visible drop-shadow-xl drop-shadow-night-950/70">
        <g className={styles.lucky}>
          <rect x="57.6" y="34" width="4.8" height="44" rx="2.4" fill="var(--color-candy-200)" />
          <path d="M57.6 44v-7.6a2.4 2.4 0 0 1 4.8 0V44Z" fill="var(--color-candy-400)" />
        </g>
        <g className={styles.rattle}>
          {Array.from({ length: STICKS }, (_, index) => <CylinderStick key={index} index={index} count={STICKS} />)}
        </g>
      </CylinderArtwork>
    </div>
  );
}

function DailyArt() {
  return (
    <svg viewBox="0 0 228 152" className="w-4/5 overflow-visible" focusable="false">
      <circle className={styles.orbit} cx="114" cy="76" r="69" fill="none" stroke="var(--color-violet-300)" strokeDasharray="1 7" />
      <g className={styles.sun} stroke="var(--color-candy-400)" strokeWidth="2" strokeLinecap="round">
        <circle cx="80" cy="61" r="23" fill="var(--color-candy-200)" />
        <path d="M80 26v-7m0 77v7M45 61h-7m77 0h7M55 36l-5-5m55 55 5 5m0-60-5 5M55 86l-5 5" />
      </g>
      <path className={styles.moon} d="M155 53a30 30 0 1 0 29 42 28 28 0 0 1-29-42Z" fill="var(--color-violet-300)" />
      <path className={styles.twinkle} d="M172 57q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9Z" fill="var(--color-bone-50)" />
      <path className={styles.twinkle} style={{ animationDelay: "1.1s" }} d="M106 111q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Z" fill="var(--color-bone-50)" />
    </svg>
  );
}

function ColorsArt() {
  return (
    <svg viewBox="0 0 228 152" className="w-[86%] overflow-visible" focusable="false">
      <path className={styles.arc} d="M24 109a96 96 0 0 1 180 0" fill="none" stroke="var(--color-violet-300)" strokeDasharray="1 6" />
      {swatches.map(({ x, y, color }, index) => (
        <circle
          key={color}
          className={styles.swatch}
          style={{ animationDelay: `${index * 0.12}s` }}
          cx={x}
          cy={y}
          r="12"
          fill={color}
          stroke="var(--color-bone-50)"
        />
      ))}
    </svg>
  );
}

/** Zodiac-style wheel, drawn as a faint watermark behind the daily tile. */
function WheelMark() {
  const ticks = Array.from({ length: 12 }, (_, index) => index * 30);
  return (
    <svg viewBox="-100 -100 200 200" className={`${styles.mark} ${styles.markSpin}`} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle r="96" />
        <circle r="78" />
        <circle r="40" />
        <circle r="18" />
        {ticks.map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M0 -78V-96M0 -40V-18" />
            <circle cy="-59" r="6" />
            <path d="M-3 -59h6M0 -62v6" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Lotus, drawn as a faint watermark behind the colours tile. */
function LotusMark() {
  const petals = Array.from({ length: 8 }, (_, index) => index * 45);
  return (
    <svg viewBox="-100 -100 200 200" className={`${styles.mark} ${styles.markSpin}`} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        {petals.map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M0 -14C22 -38 22 -72 0 -96C-22 -72 -22 -38 0 -14Z" />
            <path d="M0 -24V-84" opacity=".6" />
          </g>
        ))}
        {petals.map((angle) => (
          <path key={angle} transform={`rotate(${angle + 22.5})`} d="M0 -12C12 -28 12 -46 0 -60C-12 -46 -12 -28 0 -12Z" />
        ))}
        <circle r="10" />
      </g>
    </svg>
  );
}

/** Per-service tile colour + watermark (behind the glow and the art). */
export function ServiceBackdrop({ service }: { service: ServiceKey }) {
  switch (service) {
    case "daily":
      return (
        <div className={`${styles.backdrop} ${styles.backdropDaily}`}>
          <WheelMark />
        </div>
      );
    case "colors":
      return (
        <div className={`${styles.backdrop} ${styles.backdropColors}`}>
          <LotusMark />
        </div>
      );
    default:
      return null;
  }
}

export function ServiceArt({ service }: { service: ServiceKey }) {
  switch (service) {
    case "tarot":
      return (
        <>
          {fan.map(({ id, placement }) => (
            <div
              key={id}
              className={`relative col-start-1 row-start-1 aspect-[480/820] w-[30%] overflow-hidden rounded-[8px] bg-night-900 shadow-xl shadow-night-950/70 ring-1 ring-violet-300/50 ${placement}`}
            >
              <Image src={getCard(id).image} alt="" fill sizes={faceSizes} className="object-cover" />
            </div>
          ))}
        </>
      );
    case "siamsi":
      return <SiamsiArt />;
    case "daily":
      return <DailyArt />;
    case "colors":
      return <ColorsArt />;
  }
}
