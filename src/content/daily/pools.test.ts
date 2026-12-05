import { describe, expect, it } from "vitest";
import { ROLE_INFO } from "../colors";
import { DAILY_TOPICS, type DailyLevel } from "../types";
import { DAILY_POOLS } from "./pools";

const levels: DailyLevel[] = [1, 2, 3, 4, 5];
const { topics, advice, relation } = DAILY_POOLS;
const topicLines = Object.values(topics).flatMap((pool) => Object.values(pool).flat());
const adviceLines = Object.values(advice).flat();
const relationLines = Object.values(relation);
const emoji = /[\p{Extended_Pictographic}\p{Emoji_Presentation}\p{Emoji_Modifier}\uFE0F\u20E3]/u;

describe("daily horoscope pools", () => {
  it("has eight entries for every topic and level", () => {
    expect(Object.keys(topics).sort()).toEqual([...DAILY_TOPICS].sort());
    for (const topic of DAILY_TOPICS) {
      expect(Object.keys(topics[topic])).toEqual(levels.map(String));
      for (const level of levels) {
        expect(topics[topic][level], `${topic}, level ${level}`).toHaveLength(8);
      }
    }
  });

  it("has eight advice entries per level and one line per Taksa role", () => {
    expect(Object.keys(advice)).toEqual(levels.map(String));
    for (const level of levels) {
      expect(advice[level], `Advice level ${level}`).toHaveLength(8);
    }
    expect(Object.keys(relation).sort()).toEqual(Object.keys(ROLE_INFO).sort());
    for (const line of relationLines) {
      expect(line).not.toMatch(/[\r\n\u2028\u2029]/u);
    }
  });

  it("keeps topic entries within 40–120 characters and role lines within 90", () => {
    for (const line of topicLines) {
      expect(line.length, line).toBeGreaterThanOrEqual(40);
      expect(line.length, line).toBeLessThanOrEqual(120);
    }
    for (const line of relationLines) {
      expect(line.length, line).toBeLessThanOrEqual(90);
    }
  });

  it("has distinct, nonempty entries without emoji across all pools", () => {
    const lines = [...topicLines, ...adviceLines, ...relationLines];
    const seen = new Set<string>();
    for (const line of lines) {
      expect(line.trim(), line).not.toBe("");
      expect(line, line).not.toMatch(emoji);
      const normalized = line.trim().normalize();
      expect(seen.has(normalized), line).toBe(false);
      seen.add(normalized);
    }
  });
});
