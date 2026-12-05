import { describe, expect, it } from "vitest";
import { SIAMSI_COUNT, SIAMSI_TOPICS, type SiamsiLevel } from "../types";
import { getStick, SIAMSI_STICKS } from "./sticks";

describe("siamsi content", () => {
  it("has 28 uniquely numbered sticks in order", () => {
    expect(SIAMSI_STICKS).toHaveLength(28);
    expect(SIAMSI_STICKS.map(({ number }) => number)).toEqual(
      Array.from({ length: SIAMSI_COUNT }, (_, index) => index + 1),
    );
  });

  it("has the required level distribution", () => {
    const counts: Record<SiamsiLevel, number> = {
      excellent: 0,
      good: 0,
      fair: 0,
      caution: 0,
    };
    for (const { level } of SIAMSI_STICKS) counts[level]++;

    expect(counts).toEqual({ excellent: 6, good: 10, fair: 8, caution: 4 });
  });

  it("has complete topics, advice, and four lines per verse", () => {
    for (const { number, verse, topics, advice } of SIAMSI_STICKS) {
      expect(verse, `Stick ${number}`).toHaveLength(4);
      for (const line of verse) expect(line.trim(), `Stick ${number}`).not.toBe("");
      for (const topic of SIAMSI_TOPICS) {
        expect(topics[topic].trim(), `Stick ${number}, ${topic}`).not.toBe("");
      }
      expect(advice.trim(), `Stick ${number}`).not.toBe("");
    }
  });

  it("has short, unique titles and unique verse openings", () => {
    const titles = SIAMSI_STICKS.map(({ title }) => title.trim());
    for (const title of titles) {
      expect(title.length).toBeGreaterThan(0);
      expect(title.length).toBeLessThanOrEqual(24);
    }
    expect(new Set(titles).size).toBe(SIAMSI_COUNT);
    expect(new Set(SIAMSI_STICKS.map(({ verse }) => verse[0].trim())).size).toBe(
      SIAMSI_COUNT,
    );
  });

  it("looks up a stick by number and returns undefined outside the range", () => {
    expect(getStick(5)?.number).toBe(5);
    expect(getStick(29)).toBeUndefined();
  });
});
