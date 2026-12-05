"use client";
/** STUB — owned by ticket C. Props are the contract (see PLAN.md); keep them. */
import type { DrawnCard, Topic } from "@/content/types";

export interface ShareButtonProps {
  topic: Topic;
  drawn: DrawnCard[];
}

export function ShareButton(_props: ShareButtonProps) {
  return <div data-stub="ShareButton" />;
}
