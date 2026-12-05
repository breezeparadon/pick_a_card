"use client";

import { getReading } from "@/content/readings";
import { brand, positions, reading, share, topics } from "@/content/site";
import type { DrawnCard, Topic } from "@/content/types";

export const SHARE_WIDTH = 1080;
export const SHARE_HEIGHT = 1920;

export function ShareImage({ topic, drawn }: { topic: Topic; drawn: DrawnCard[] }) {
  const featured = drawn.find(({ position }) => position === "present") ?? drawn[0];
  const advice = featured && getReading(featured.card.id)?.advice[featured.reversed ? "reversed" : "upright"];
  const cardWidth = drawn.length === 1 ? 420 : 276;

  return (
    <div
      className="flex flex-col items-center justify-between overflow-hidden border-8 border-night-700 bg-night-950 px-[68px] py-[104px] text-center text-bone-50"
      style={{
        width: SHARE_WIDTH,
        height: SHARE_HEIGHT,
        backgroundImage: [
          "radial-gradient(ellipse at 75% 8%, color-mix(in oklab, var(--color-candy-400) 28%, transparent), transparent 47%)",
          "radial-gradient(circle, var(--color-violet-300) 1px, transparent 2px)",
          "radial-gradient(circle, var(--color-candy-200) 2px, transparent 3px)",
        ].join(", "),
        backgroundSize: "100% 100%, 71px 89px, 197px 161px",
        backgroundPosition: "0 0, 15px 31px, 48px 12px",
      }}
    >
      <header>
        <p className="font-gothic text-[118px] leading-none text-candy-200">{brand.wordmark}</p>
        <p className="mt-[48px] font-display text-[56px]">
          <span aria-hidden="true">{topics[topic].emoji}</span> {topics[topic].label}
        </p>
      </header>

      <div className="flex justify-center gap-[24px]">
        {drawn.map(({ card, reversed, position }) => (
          <figure key={position} style={{ width: cardWidth }}>
            <p className="mb-[16px] text-[30px] text-violet-300">{positions[position].label}</p>
            {/* The PNG exporter embeds the same-origin card face directly. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.image}
              alt=""
              width={cardWidth}
              height={Math.round(cardWidth * 820 / 480)}
              className="block rounded-[22px] border-2 border-violet-300 object-cover"
              style={{ transform: reversed ? "rotate(180deg)" : undefined }}
            />
            <figcaption className="mt-[22px]">
              <p className="font-display text-[32px] leading-normal">{card.nameTh}</p>
              <p className="font-gothic text-[34px] leading-tight text-violet-300">{card.nameEn}</p>
              <p className="mt-[8px] text-[26px] text-candy-200">
                {reading.orientation[reversed ? "reversed" : "upright"]}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {advice && (
        <div className="w-full rounded-[32px] border-2 border-night-700 bg-night-800 px-[42px] py-[28px]">
          <p className="font-display text-[34px] text-candy-200">{reading.steps.result.adviceLabel}</p>
          <p className="mt-[12px] text-[34px]">{advice}</p>
        </div>
      )}
      <footer className="text-[28px] text-bone-300">{share.imageFooter}</footer>
    </div>
  );
}
