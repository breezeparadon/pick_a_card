import { describe, expect, it } from "vitest";
import { detectTopic } from "./detect-topic";

describe("detectTopic", () => {
  it("detects love", () => expect(detectTopic("เขาคิดยังไงกับเรา")).toBe("love"));
  it("detects work", () => expect(detectTopic("ควรเปลี่ยนงานตอนนี้ไหม")).toBe("work"));
  it("detects money", () => expect(detectTopic("ช่วงนี้ควรเก็บเงินหรือลงทุน")).toBe("money"));
  it("prefers the stronger match", () => expect(detectTopic("เงินเดือนงานใหม่จะดีไหม")).toBe("money"));
  it("falls back to general", () => expect(detectTopic("เดือนนี้ดวงเป็นยังไง")).toBe("general"));
  it("handles empty", () => expect(detectTopic("   ")).toBe("general"));
});
