import type { Position, SpreadKind } from "@/content/types";

export const easeExpo = [0.16, 1, 0.3, 1] as const;
export const cardSpring = { type: "spring", stiffness: 260, damping: 24 } as const;

export const spreadPositions: Record<SpreadKind, readonly Position[]> = {
  one: ["single"],
  three: ["past", "present", "future"],
};

export const focusRing = "focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950";
const pill = `inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2 font-semibold ${focusRing}`;
export const primaryButton = `${pill} bg-candy-400 text-night-950 hover:bg-candy-200`;
export const secondaryButton = `${pill} border border-violet-300 text-violet-300 hover:bg-night-700`;
export const orientationChip = "inline-block rounded-full border border-night-700 bg-night-900 px-3 py-1 text-sm text-candy-200";
export const subtitleClass = "mx-auto mt-4 max-w-xl text-base leading-relaxed text-bone-300 md:text-lg";
