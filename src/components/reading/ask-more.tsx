"use client";
/** STUB — owned by ticket C. Props are the contract (see PLAN.md); keep them. */
import type { DrawnCard, Topic } from "@/content/types";

export interface AskMoreProps {
  topic: Topic;
  drawn: DrawnCard[];
}

export function AskMore(_props: AskMoreProps) {
  return <div data-stub="AskMore" />;
}
