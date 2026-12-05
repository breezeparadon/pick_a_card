import { describe, expect, it } from "vitest";
import { BIRTH_DAYS, PLANET_COLORS } from "@/content/colors";
import { DAILY_TOPICS, type DailyLevel, type DailyPools } from "@/content/types";
import { seeded } from "@/lib/taksa/taksa";
import { dailyReading } from "./reading";

const sunday = new Date("2026-12-06T08:00:00+07:00");

function levelPools(prefix: string): Record<DailyLevel, string[]> {
  return { 1: [prefix + "1"], 2: [prefix + "2"], 3: [prefix + "3"], 4: [prefix + "4"], 5: [prefix + "5"] };
}

const pools: DailyPools = {
  topics: {
    overall: levelPools("overall"),
    love: levelPools("love"),
    work: levelPools("work"),
    money: levelPools("money"),
    health: levelPools("health"),
  },
  advice: levelPools("advice"),
  relation: { boriwan: "", ayu: "", det: "", si: "", mula: "", utsaha: "", montri: "", kalakini: "relation" },
};

describe("dailyReading", () => {
  it("is deterministic throughout the same Bangkok date and uses the generated levels to pick text", () => {
    const reading = dailyReading("mon", sunday, pools);
    expect(reading).toEqual(dailyReading("mon", sunday, pools));
    expect(reading).toEqual(dailyReading("mon", new Date("2026-12-05T17:00:00Z"), pools));
    for (const topic of DAILY_TOPICS) {
      expect(reading.texts[topic]).toBe(topic + reading.levels[topic]);
    }
    expect(reading.advice).toBe("advice" + reading.levels.overall);
  });

  it("changes at Bangkok midnight", () => {
    const before = dailyReading("mon", new Date("2026-12-05T16:59:59Z"), pools);
    const after = dailyReading("mon", new Date("2026-12-05T17:00:00Z"), pools);
    expect([before.dateKey, after.dateKey]).toEqual(["2026-12-05", "2026-12-06"]);
    expect(before.levels).not.toEqual(after.levels);
  });

  it("keeps levels in range and rounds the four-topic mean", () => {
    for (const birthDay of BIRTH_DAYS) {
      for (let day = 6; day < 13; day++) {
        const { levels, luckyNumber } = dailyReading(birthDay, new Date(Date.UTC(2026, 11, day)), pools);
        for (const level of Object.values(levels)) {
          expect(level).toBeGreaterThanOrEqual(1);
          expect(level).toBeLessThanOrEqual(5);
        }
        expect(levels.overall).toBe(Math.round((levels.love + levels.work + levels.money + levels.health) / 4));
        expect(luckyNumber).toBeGreaterThanOrEqual(1);
        expect(luckyNumber).toBeLessThanOrEqual(99);
      }
    }
  });

  it("uses base 2 for a Monday birth on Sunday and finds colours from Sunday's roles", () => {
    const reading = dailyReading("mon", sunday, pools);
    expect(reading.role).toBe("kalakini");
    expect(reading.relation).toBe("relation");
    for (const topic of ["love", "work", "money", "health"] as const) {
      expect(reading.levels[topic]).toBe(2 + Math.floor(seeded(reading.dateKey, "mon", topic) * 3) - 1);
    }
    expect(reading.luckyColors).toEqual(PLANET_COLORS.mercury);
    expect(reading.avoidColors).toEqual(PLANET_COLORS.venus);
  });

  it("returns empty strings when the pools are empty", () => {
    const emptyLevels = { 1: [], 2: [], 3: [], 4: [], 5: [] };
    const reading = dailyReading("mon", sunday, {
      topics: { overall: emptyLevels, love: emptyLevels, work: emptyLevels, money: emptyLevels, health: emptyLevels },
      advice: emptyLevels,
      relation: { ...pools.relation, kalakini: "" },
    });
    expect(Object.values(reading.texts)).toEqual(["", "", "", "", ""]);
    expect(reading.advice).toBe("");
    expect(reading.relation).toBe("");
  });
});
