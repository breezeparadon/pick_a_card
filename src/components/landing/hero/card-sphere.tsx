import Image from "next/image";
import type { CSSProperties } from "react";
import { CardBack } from "@/components/tarot/card-back";
import { CARDS } from "@/content/cards";
import styles from "./hero.module.css";

const rowTilts = [-28, -10, 8, 26];
const cardsPerRow = 9;
const cardBackSlots = new Set([2, 7, 12, 16, 24, 31]);

/** Mobile: two tilted rings of double-sided cards (face out front, card back behind) filling the screen behind the copy. */
const RING_CARDS = 10;
const RINGS = [
  { y: "-24svh", seed: 5 },
  { y: "24svh", seed: 41 },
];

function CardRing({ y, seed }: { y: string; seed: number }) {
  return Array.from({ length: RING_CARDS }, (_, index) => {
    const card = CARDS[(index * 23 + seed) % CARDS.length];
    return (
      <div
        key={`ring-${seed}-${card.id}`}
        className={styles.ringCard}
        style={{
          "--ring-y": y,
          "--ring-angle": `${index * (360 / RING_CARDS) + (seed % 2 ? 18 : 0)}deg`,
          "--card-roll": `${(index * 5) % 9 - 4}deg`,
        } as CSSProperties}
      >
        <div className={styles.ringFace}>
          <Image src={card.image} alt="" fill sizes="80px" className="rounded-[8px] object-cover" />
        </div>
        <div className={`${styles.ringFace} ${styles.ringBack}`}>
          <CardBack />
        </div>
      </div>
    );
  });
}

export function CardSphere() {
  return [...RINGS.map((ring) => <CardRing key={ring.seed} {...ring} />), ...rowTilts.flatMap((tilt, row) =>
    Array.from({ length: cardsPerRow }, (_, column) => {
      const slot = row * cardsPerRow + column;
      const angle = column * (360 / cardsPerRow) + row * 13 - 20;
      const roll = (slot * 7) % 13 - 6;
      const depth = (1 + Math.cos(angle * Math.PI / 180)) / 2;
      const card = CARDS[(slot * 17) % CARDS.length];
      const eager = Math.cos(angle * Math.PI / 180) >= Math.cos(44 * Math.PI / 180);

      return (
        <div
          key={card.id}
          className={`${styles.card} ${column % 2 ? styles.desktopCard : ""}`}
          style={{
            "--card-angle": `${angle}deg`,
            "--card-tilt": `${tilt}deg`,
            "--mobile-card-tilt": `${tilt * 1.65}deg`,
            "--card-roll": `${roll}deg`,
            "--card-shade": 0.12 + 0.26 * depth,
          } as CSSProperties}
        >
          {cardBackSlots.has(slot) ? (
            <CardBack />
          ) : (
            <Image
              src={card.image}
              alt=""
              fill
              sizes="(width < 768px) 64px, 128px"
              loading={eager ? "eager" : "lazy"}
              className="rounded-[8px] object-cover"
            />
          )}
        </div>
      );
    }),
  )];
}
