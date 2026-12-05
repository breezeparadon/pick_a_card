import { CARDS, getCard } from "@/content/cards";
import type { CardId, DrawnCard, Position, SpreadKind } from "@/content/types";
import { REVERSED_CHANCE } from "@/lib/config";

const positionsBySpread: Record<SpreadKind, readonly Position[]> = {
  one: ["single"],
  three: ["past", "present", "future"],
};

export function cryptoRandom(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
}

export function shuffleDeck(rng: () => number = Math.random): CardId[] {
  const deck = CARDS.map(({ id }) => id);
  for (let index = deck.length - 1; index > 0; index--) {
    const other = Math.floor(rng() * (index + 1));
    [deck[index], deck[other]] = [deck[other], deck[index]];
  }
  return deck;
}

export function drawFromDeck(
  deck: readonly CardId[],
  pickedIndices: readonly number[],
  spread: SpreadKind,
  rng: () => number = Math.random,
): DrawnCard[] {
  const positions = positionsBySpread[spread];
  if (pickedIndices.length !== positions.length) throw new Error("Wrong pick count");
  if (new Set(pickedIndices).size !== pickedIndices.length) throw new Error("Duplicate pick");

  return Array.from(pickedIndices, (index, pick) => {
    if (!Number.isInteger(index) || index < 0 || index >= deck.length) {
      throw new Error("Pick index out of range");
    }
    return { card: getCard(deck[index]), reversed: rng() < REVERSED_CHANCE, position: positions[pick] };
  });
}
