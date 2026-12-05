import { describe, expect, it } from "vitest";
import { CARDS } from "@/content/cards";
import { REVERSED_CHANCE } from "@/lib/config";
import { cryptoRandom, drawFromDeck, shuffleDeck } from "./draw";

function seededRandom(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

describe("tarot deck", () => {
  it("shuffles all 78 cards in deterministic order for a given seed", () => {
    const shuffled = shuffleDeck(seededRandom(42));
    expect(shuffled).toHaveLength(78);
    expect(new Set(shuffled)).toEqual(new Set(CARDS.map(({ id }) => id)));
    expect(shuffled).toEqual(shuffleDeck(seededRandom(42)));
    expect(shuffled).not.toEqual(shuffleDeck(seededRandom(43)));
  });

  it("provides a crypto random fraction in the expected range", () => {
    const value = cryptoRandom();
    expect(value).toBeGreaterThanOrEqual(0);
    expect(value).toBeLessThan(1);
  });

  it("assigns positions in pick order and uses the reversal threshold", () => {
    const deck = shuffleDeck(seededRandom(42));
    const draws = drawFromDeck(deck, [7, 2, 4], "three", () => 0);
    expect(draws.map(({ card, position, reversed }) => [card.id, position, reversed])).toEqual([
      [deck[7], "past", true],
      [deck[2], "present", true],
      [deck[4], "future", true],
    ]);
    expect(drawFromDeck(deck, [2], "one", () => REVERSED_CHANCE)[0])
      .toMatchObject({ position: "single", reversed: false });
  });

  it("rejects wrong counts, repeated picks and invalid indices", () => {
    const deck = shuffleDeck(seededRandom(42));
    expect(() => drawFromDeck(deck, [0], "three")).toThrow("Wrong pick count");
    expect(() => drawFromDeck(deck, [0, 1, 1], "three")).toThrow("Duplicate pick");
    for (const index of [-1, deck.length, 0.5, NaN]) {
      expect(() => drawFromDeck(deck, [index], "one")).toThrow("Pick index out of range");
    }
  });
});
