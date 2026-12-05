import Image from "next/image";

import { SiamsiCylinderArt } from "@/components/siamsi/cylinder-art";
import { getCard } from "@/content/cards";
import type { ServiceKey } from "@/content/types";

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
      return <SiamsiCylinderArt className="h-[88%] w-[54%] drop-shadow-xl drop-shadow-night-950/70" />;
    case "daily":
      return (
        <svg viewBox="0 0 228 152" className="w-4/5" focusable="false">
          <circle cx="114" cy="76" r="69" fill="none" stroke="var(--color-violet-300)" strokeDasharray="1 7" />
          <g stroke="var(--color-candy-400)" strokeWidth="2" strokeLinecap="round">
            <circle cx="80" cy="61" r="23" fill="var(--color-candy-200)" />
            <path d="M80 26v-7m0 77v7M45 61h-7m77 0h7M55 36l-5-5m55 55 5 5m0-60-5 5M55 86l-5 5" />
          </g>
          <path
            d="M155 53a30 30 0 1 0 29 42 28 28 0 0 1-29-42Z"
            fill="var(--color-violet-300)"
          />
          <path
            d="M172 57q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9ZM106 111q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Z"
            fill="var(--color-bone-50)"
          />
        </svg>
      );
    case "colors":
      return (
        <svg viewBox="0 0 228 152" className="w-[86%]" focusable="false">
          <path d="M24 109a96 96 0 0 1 180 0" fill="none" stroke="var(--color-violet-300)" strokeDasharray="1 6" />
          {swatches.map(({ x, y, color }) => (
            <circle key={color} cx={x} cy={y} r="12" fill={color} stroke="var(--color-bone-50)" />
          ))}
        </svg>
      );
  }
}
