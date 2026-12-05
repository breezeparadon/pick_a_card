"use client";

import { motion, type Transition } from "motion/react";
import Image from "next/image";
import { reading } from "@/content/site";
import type { TarotCard as TarotCardData } from "@/content/types";
import { cn } from "@/lib/utils";
import { CardBack } from "./card-back";

export interface TarotCardProps {
  card: TarotCardData | null;
  reversed?: boolean;
  flipped: boolean;
  glow?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

const flipTransition: Transition = {
  duration: 0.8,
  ease: [0.16, 1, 0.3, 1],
};

const sideClassName = "absolute inset-0 overflow-hidden rounded-[8px] backface-hidden motion-reduce:transition-opacity motion-reduce:duration-200";

export function TarotCard({
  card,
  reversed = false,
  flipped,
  glow = false,
  sizes = "(min-width:1024px) 240px, 40vw",
  priority = false,
  className,
}: TarotCardProps) {
  const faceUp = card !== null && flipped;

  return (
    <div className={cn("relative aspect-[480/820] perspective-card", className)}>
      {glow && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[8px] shadow-[0_0_40px] shadow-candy-400/50 motion-reduce:opacity-75!"
          initial={false}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
        />
      )}
      <motion.div
        className="absolute inset-0 preserve-3d motion-reduce:transform-none!"
        initial={false}
        animate={{
          rotateY: faceUp ? 180 : 0,
          scale: faceUp ? [null, 1.06, 1] : 1,
          y: faceUp ? [null, -12, 0] : 0,
        }}
        transition={flipTransition}
      >
        <div className={cn(sideClassName, faceUp && "motion-reduce:opacity-0")}>
          <CardBack />
        </div>
        {card && (
          <div
            aria-hidden={!faceUp}
            className={cn(
              sideClassName,
              "rotate-y-180 bg-night-900 motion-reduce:transform-none",
              !faceUp && "motion-reduce:opacity-0",
            )}
          >
            <div className={cn("absolute inset-0", reversed && "rotate-180")}>
              <Image
                src={card.image}
                alt={`${card.nameTh} (${card.nameEn})${reversed ? ` · ${reading.orientation.reversed}` : ""}`}
                fill
                sizes={sizes}
                preload={priority}
                className="object-cover"
              />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[8px] ring-1 ring-bone-50/10 ring-inset" />
          </div>
        )}
      </motion.div>
    </div>
  );
}
