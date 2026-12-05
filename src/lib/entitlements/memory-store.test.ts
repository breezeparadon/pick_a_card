import { describe, expect, it } from "vitest";
import { MemoryEntitlementStore } from "./memory-store";

describe("in-memory entitlements", () => {
  it("enforces the limit independently per subject and refunds free asks", async () => {
    const store = new MemoryEntitlementStore({ dailyLimit: 1 });
    const attempts = await Promise.all([store.consumeAsk("vid:a"), store.consumeAsk("vid:a")]);
    expect(attempts.map(({ ok }) => ok)).toEqual([true, false]);
    expect(await store.consumeAsk("vid:b")).toMatchObject({ ok: true });
    await store.refundAsk("vid:a");
    expect(await store.getAllowance("vid:a")).toMatchObject({ usedToday: 0, remaining: 1 });
  });

  it("resets free usage at Bangkok midnight and carries credits over", async () => {
    let now = new Date("2026-12-31T16:59:59.999Z");
    const store = new MemoryEntitlementStore({ dailyLimit: 1, now: () => now });
    await store.addCredits("vid:a", 1, "coupon:test");
    expect((await store.consumeAsk("vid:a")).allowance).toMatchObject({
      usedToday: 1,
      credits: 1,
      resetsAt: "2026-12-31T17:00:00.000Z",
    });
    now = new Date("2026-12-31T17:00:00.000Z");
    await store.consumeAsk("vid:a");
    expect(await store.getAllowance("vid:a")).toMatchObject({
      usedToday: 1,
      credits: 1,
      resetsAt: "2027-01-01T17:00:00.000Z",
    });
  });

  it("spends free asks before credits and refunds in reverse order", async () => {
    const store = new MemoryEntitlementStore({ dailyLimit: 1 });
    await store.addCredits("vid:a", 1, "coupon:test");
    await store.consumeAsk("vid:a");
    await store.consumeAsk("vid:a");
    expect((await store.consumeAsk("vid:a")).ok).toBe(false);
    await store.refundAsk("vid:a");
    expect(await store.getAllowance("vid:a")).toMatchObject({ usedToday: 1, credits: 1 });
    await store.refundAsk("vid:a");
    expect(await store.getAllowance("vid:a")).toMatchObject({ usedToday: 0, credits: 1 });
  });

  it("keeps paired debits atomic and refunds the exact request across midnight", async () => {
    let now = new Date("2026-12-31T16:59:59.999Z");
    const store = new MemoryEntitlementStore({ dailyLimit: 1, now: () => now });
    await store.addCredits("vid:a", 1, "coupon:test");
    const refundFree = await store.reserveAsk(["vid:a", "ip:a"]);
    const refundCredit = await store.reserveAsk(["vid:a", "ip:b"]);
    expect(refundFree).toBeTypeOf("function");
    expect(refundCredit).toBeTypeOf("function");
    expect(await store.reserveAsk(["vid:b", "ip:a"])).toBeNull();
    expect(await store.getAllowance("vid:b")).toMatchObject({ remaining: 1 });
    await refundFree?.();
    expect(await store.getAllowance("vid:a")).toMatchObject({ usedToday: 0, credits: 0 });
    now = new Date("2026-12-31T17:00:00.000Z");
    expect(await store.reserveAsk(["vid:a", "ip:b"])).toBeTypeOf("function");
    await refundCredit?.();
    expect(await store.getAllowance("vid:a")).toMatchObject({ usedToday: 1, credits: 1 });
    expect(await store.getAllowance("ip:b")).toMatchObject({ usedToday: 1, credits: 0 });
  });
});
