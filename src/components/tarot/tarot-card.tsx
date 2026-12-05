"use client";
/** STUB — owned by ticket U. Props are the contract (see PLAN.md). */
import type { TarotCard as TarotCardData } from "@/content/types";

export interface TarotCardProps {
  card: TarotCardData | null;
  reversed?: boolean;
  flipped: boolean;
  glow?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function TarotCard({ className }: TarotCardProps) {
  return <div className={className} />;
}
