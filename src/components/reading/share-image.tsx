"use client";

import { getReading } from "@/content/readings";
import { brand, positions, reading, share, topics } from "@/content/site";
import type { DrawnCard, Topic } from "@/content/types";

export const SHARE_WIDTH = 1080;
export const SHARE_HEIGHT = 1920;

/* ---------- Backdrop: a night sky. Deterministic, so every export looks the same. ---------- */

function seededStars(count: number, seed: number) {
  let state = seed;
  const next = () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    x: Math.round(next() * SHARE_WIDTH),
    y: Math.round(next() * SHARE_HEIGHT),
    r: 0.6 + next() * 1.6,
    o: 0.25 + next() * 0.6,
    pink: next() > 0.78,
  }));
}

const STARS = seededStars(170, 2569);
const SPARKLE = "M0-1C.12-.33.33-.12 1 0 .33.12.12.33 0 1-.12.33-.33.12-1 0-.33-.12-.12-.33 0-1Z";
const SPARKLES = [
  { x: 128, y: 300, s: 22, c: "var(--color-violet-300)" },
  { x: 960, y: 232, s: 30, c: "var(--color-candy-200)" },
  { x: 900, y: 760, s: 16, c: "var(--color-bone-50)" },
  { x: 150, y: 1040, s: 18, c: "var(--color-candy-200)" },
  { x: 990, y: 1300, s: 22, c: "var(--color-violet-300)" },
  { x: 96, y: 1560, s: 14, c: "var(--color-bone-50)" },
];
/** A small constellation drawn faintly behind the header. */
const CONSTELLATION = [
  [150, 470], [250, 410], [330, 455], [440, 390], [520, 430],
] as const;

function ShareBackdrop() {
  const corner = (x: number, y: number) => (
    <path key={`${x}-${y}`} d={SPARKLE} transform={`translate(${x} ${y}) scale(13)`} fill="var(--color-candy-200)" />
  );

  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0"
      width={SHARE_WIDTH}
      height={SHARE_HEIGHT}
      viewBox={`0 0 ${SHARE_WIDTH} ${SHARE_HEIGHT}`}
    >
      <defs>
        <linearGradient id="share-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07040d" />
          <stop offset="0.45" stopColor="#120a22" />
          <stop offset="0.82" stopColor="#1d0f2e" />
          <stop offset="1" stopColor="#2a1236" />
        </linearGradient>
        <radialGradient id="share-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="var(--color-violet-300)" stopOpacity="0.22" />
          <stop offset="0.55" stopColor="var(--color-candy-400)" stopOpacity="0.08" />
          <stop offset="1" stopColor="var(--color-candy-400)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="share-glow-top" cx="0.82" cy="0.04" r="0.6">
          <stop offset="0" stopColor="var(--color-candy-400)" stopOpacity="0.26" />
          <stop offset="1" stopColor="var(--color-candy-400)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="share-glow-bottom" cx="0.15" cy="1" r="0.7">
          <stop offset="0" stopColor="var(--color-violet-500)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--color-violet-500)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="share-meteor" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-bone-50)" stopOpacity="0" />
          <stop offset="0.75" stopColor="var(--color-violet-300)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--color-bone-50)" />
        </linearGradient>
        <linearGradient id="share-word" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-candy-400)" stopOpacity="0.16" />
          <stop offset="1" stopColor="var(--color-violet-300)" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      <rect width={SHARE_WIDTH} height={SHARE_HEIGHT} fill="url(#share-sky)" />
      <rect width={SHARE_WIDTH} height={SHARE_HEIGHT} fill="url(#share-glow-top)" />
      <rect width={SHARE_WIDTH} height={SHARE_HEIGHT} fill="url(#share-glow-bottom)" />
      <ellipse cx={SHARE_WIDTH / 2} cy={880} rx={620} ry={560} fill="url(#share-halo)" />

      {STARS.map((star, index) => (
        <circle
          key={index}
          cx={star.x}
          cy={star.y}
          r={star.r}
          opacity={star.o}
          fill={star.pink ? "var(--color-candy-200)" : "var(--color-bone-50)"}
        />
      ))}

      <polyline
        points={CONSTELLATION.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        stroke="var(--color-violet-300)"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      {CONSTELLATION.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={3} fill="var(--color-bone-50)" opacity="0.7" />
      ))}

      {SPARKLES.map(({ x, y, s, c }) => (
        <path key={`${x}-${y}`} d={SPARKLE} transform={`translate(${x} ${y}) scale(${s})`} fill={c} opacity="0.85" />
      ))}

      {/* Shooting stars, head at the lower left. */}
      {[
        { x: 1046, y: 64, len: 210 },
        { x: 300, y: 1180, len: 200 },
      ].map(({ x, y, len }) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(150)`}>
          <rect x={0} y={-1.5} width={len} height={3} rx={1.5} fill="url(#share-meteor)" />
          <circle cx={len} cy={0} r={5} fill="var(--color-bone-50)" />
          <circle cx={len} cy={0} r={14} fill="var(--color-candy-200)" opacity="0.25" />
        </g>
      ))}

      {/* Faint outlined wordmark sitting on the bottom edge, as in the site footer. */}
      <text
        x={SHARE_WIDTH / 2}
        y={SHARE_HEIGHT + 60}
        textAnchor="middle"
        fontFamily="var(--font-pirata)"
        fontSize="430"
        fill="url(#share-word)"
        stroke="var(--color-violet-300)"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      >
        {brand.wordmark}
      </text>

      {/* Thin double frame with sparkle corners. */}
      <rect x={28} y={28} width={SHARE_WIDTH - 56} height={SHARE_HEIGHT - 56} rx={8} fill="none" stroke="var(--color-violet-300)" strokeOpacity="0.45" strokeWidth="2" />
      <rect x={42} y={42} width={SHARE_WIDTH - 84} height={SHARE_HEIGHT - 84} rx={6} fill="none" stroke="var(--color-candy-200)" strokeOpacity="0.18" strokeWidth="1" />
      {[corner(28, 28), corner(SHARE_WIDTH - 28, 28), corner(28, SHARE_HEIGHT - 28), corner(SHARE_WIDTH - 28, SHARE_HEIGHT - 28)]}
    </svg>
  );
}

export function ShareImage({
  question,
  summary,
  topic,
  drawn,
  faces,
}: {
  question: string;
  /** Card faces as data URLs (see ShareButton); falls back to the image path. */
  faces?: string[];
  summary?: string;
  topic: Topic;
  drawn: DrawnCard[];
}) {
  const featured = drawn.find(({ position }) => position === "present") ?? drawn[0];
  const advice = featured && getReading(featured.card.id)?.advice[featured.reversed ? "reversed" : "upright"];
  const single = drawn.length === 1;
  const cardWidth = single ? 330 : 236;
  const body = summary?.trim() || advice;
  const bodyLabel = summary?.trim() ? share.summaryLabel : reading.steps.result.adviceLabel;

  return (
    <div
      className="relative flex flex-col items-center overflow-hidden bg-night-950 px-[88px] pt-[104px] pb-[96px] text-center text-bone-50"
      style={{ width: SHARE_WIDTH, height: SHARE_HEIGHT }}
    >
      <ShareBackdrop />

      <header className="relative">
        <p className="font-gothic text-[104px] leading-none text-candy-200">{brand.wordmark}</p>
        <p className="mt-[18px] text-[30px] tracking-wide text-violet-300">{topics[topic].label}</p>
      </header>

      <div className="relative flex w-full flex-1 flex-col items-center justify-center gap-[52px] py-[40px]">
        {question.trim() && (
          <div className="w-full">
            <p className="text-[26px] text-bone-300">{share.questionLabel}</p>
            <p className="mx-auto mt-[8px] line-clamp-2 max-w-[860px] font-display text-[44px] leading-[1.45]">
              &ldquo;{question.trim()}&rdquo;
            </p>
          </div>
        )}

        <div className="flex justify-center gap-[28px]">
          {drawn.map(({ card, reversed, position }, index) => (
            <figure key={position} style={{ width: cardWidth }}>
              {!single && <p className="mb-[12px] text-[24px] text-violet-300">{positions[position].label}</p>}
              {/* The PNG exporter embeds the same-origin card face directly. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={faces?.[index] ?? card.image}
                alt=""
                width={cardWidth}
                height={Math.round(cardWidth * 820 / 480)}
                className="block rounded-[8px] border-2 border-violet-300/70 object-cover shadow-[0_24px_60px_-20px_rgba(196,176,255,0.45)]"
                style={{ transform: reversed ? "rotate(180deg)" : undefined }}
              />
              <figcaption className="mt-[16px]">
                <p className="font-display text-[28px] leading-snug">{card.nameTh}</p>
                <p className="mt-[2px] text-[22px] text-candy-200">
                  {reading.orientation[reversed ? "reversed" : "upright"]}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {body && (
          <div className="w-full rounded-[16px] border border-violet-300/30 bg-night-900/75 px-[48px] pt-[34px] pb-[38px] text-start">
            <p className="font-display text-[32px] text-candy-200">{bodyLabel}</p>
            <p className="mt-[14px] line-clamp-[11] text-[31px] leading-[1.62] whitespace-pre-wrap">{body}</p>
          </div>
        )}
      </div>
      <footer className="relative text-[26px] text-bone-300">{share.imageFooter}</footer>
    </div>
  );
}
