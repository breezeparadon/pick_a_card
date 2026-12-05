import { describe, expect, it } from "vitest";
import { CARDS } from "../cards";
import { TOPICS } from "../types";
import { READINGS } from "./index";

describe("readings content", () => {
  it("has a complete reading for all 78 cards", () => {
    const missing = CARDS.filter((c) => !READINGS[c.id]).map((c) => c.id);
    expect(missing).toEqual([]);
    for (const c of CARDS) {
      const r = READINGS[c.id]!;
      for (const o of ["upright", "reversed"] as const) {
        expect(r.keywords[o].length, `${c.id} ${o} keywords`).toBeGreaterThanOrEqual(3);
        expect(r.advice[o].length, `${c.id} ${o} advice`).toBeGreaterThan(10);
        for (const t of TOPICS) expect(r[o][t].length, `${c.id} ${o} ${t}`).toBeGreaterThan(80);
      }
    }
  });
  it("has no duplicated passages", () => {
    const all = Object.values(READINGS).flatMap((r) => TOPICS.flatMap((t) => [r!.upright[t], r!.reversed[t]]));
    expect(new Set(all).size).toBe(all.length);
  });
});
