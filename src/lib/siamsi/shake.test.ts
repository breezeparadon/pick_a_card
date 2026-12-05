import { describe, expect, it } from "vitest";
import { addEnergy, hasEnoughEnergy, shakeProgress } from "./shake";

describe("shake energy", () => {
  it("reaches the threshold after 1600 ms of holding", () => {
    const partial = addEnergy({ energy: 0 }, 1599, 1);
    expect(hasEnoughEnergy(partial)).toBe(false);
    const complete = addEnergy(partial, 1, 1);
    expect(hasEnoughEnergy(complete)).toBe(true);
    expect(shakeProgress(complete)).toBe(1);
  });

  it("weights elapsed time by intensity and caps progress", () => {
    const partial = addEnergy({ energy: 0 }, 400, 2);
    expect(shakeProgress(partial)).toBe(0.5);
    expect(shakeProgress(addEnergy(partial, 1000, 2))).toBe(1);
  });

  it("loses energy while resting and stops at zero", () => {
    const partial = addEnergy({ energy: 0 }, 800, 1);
    expect(shakeProgress(addEnergy(partial, 100, 0))).toBeLessThan(0.5);
    expect(shakeProgress(addEnergy(partial, 800, 0))).toBe(0);
    expect(shakeProgress(partial)).toBe(0.5);
  });
});
