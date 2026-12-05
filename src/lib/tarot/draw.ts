/** STUB — owned by ticket L. Signatures are the contract (see PLAN.md). */
import type { CardId, DrawnCard, SpreadKind } from "@/content/types";

export function shuffleDeck(_rng: () => number = Math.random): CardId[] {
  throw new Error("not implemented");
}

export function drawFromDeck(
  _deck: readonly CardId[],
  _pickedIndices: readonly number[],
  _spread: SpreadKind,
  _rng: () => number = Math.random,
): DrawnCard[] {
  throw new Error("not implemented");
}
