import { describe, expect, it } from "vitest";
import { roleOf, seeded, taksaFor, zonedDate } from "./taksa";

describe("taksa", () => {
  it("Sunday: กาลกิณี is Venus (ฟ้า/น้ำเงิน), ศรี is Mercury", () => {
    const sunday = taksaFor("sun");
    expect(sunday.kalakini).toBe("venus");
    expect(sunday.si).toBe("mercury");
    expect(sunday.det).toBe("mars");
  });
  it("Monday: กาลกิณี is the Sun (แดง)", () => expect(taksaFor("moon").kalakini).toBe("sun"));
  it("Saturday: กาลกิณี is Mercury (เขียว)", () => expect(taksaFor("saturn").kalakini).toBe("mercury"));
  it("roleOf is the inverse of taksaFor", () => {
    expect(roleOf("sun", "venus")).toBe("kalakini");
    expect(roleOf("moon", "moon")).toBe("boriwan");
  });
  it("zonedDate uses Bangkok", () => {
    expect(zonedDate(new Date("2026-12-05T18:30:00Z"))).toEqual({ key: "2026-12-06", weekday: 0 });
  });
  it("seeded is deterministic and in range", () => {
    expect(seeded("2026-12-05", "sun")).toBe(seeded("2026-12-05", "sun"));
    const v = seeded("x");
    expect(v).toBeGreaterThanOrEqual(0);
    expect(v).toBeLessThan(1);
  });
});
