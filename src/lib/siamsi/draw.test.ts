import { describe, expect, it } from "vitest";
import { SIAMSI_COUNT } from "@/content/types";
import { drawStickNumber } from "./draw";

describe("drawStickNumber", () => {
  it("draws within the supported range using the default RNG", () => {
    for (let i = 0; i < 100; i++) {
      const number = drawStickNumber();
      expect(Number.isInteger(number)).toBe(true);
      expect(number).toBeGreaterThanOrEqual(1);
      expect(number).toBeLessThanOrEqual(SIAMSI_COUNT);
    }
  });

  it("maps the ends of the RNG interval to the first and last sticks", () => {
    expect(drawStickNumber(() => 0)).toBe(1);
    expect(drawStickNumber(() => 0.9999)).toBe(28);
  });

  it("distributes 28,000 seeded draws roughly evenly", () => {
    let seed = 42;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 2 ** 32;
    };
    const counts = Array<number>(SIAMSI_COUNT).fill(0);
    for (let i = 0; i < 28_000; i++) {
      counts[drawStickNumber(random) - 1]++;
    }
    for (const count of counts) {
      expect(count).toBeGreaterThan(900);
      expect(count).toBeLessThan(1100);
    }
  });
});
