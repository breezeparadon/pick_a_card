/**
 * Entitlements contract — lead-owned. Everything that decides "may this visitor ask the AI?"
 * goes through an EntitlementStore, so a future coupon system (art-shop customers redeeming a
 * code for extra credits) only needs a new store implementation + a redeem route, not a rewrite.
 */

export interface Allowance {
  /** Free asks per day. */
  dailyLimit: number;
  /** Free asks used today. */
  usedToday: number;
  /** Extra paid/coupon credits (always 0 until coupons exist). */
  credits: number;
  /** Free remaining today + credits. */
  remaining: number;
  /** ISO timestamp of the next daily reset (midnight Asia/Bangkok). */
  resetsAt: string;
}

export interface EntitlementStore {
  getAllowance(subjectId: string): Promise<Allowance>;
  /** Atomically consume one ask (free first, then credits). ok=false when nothing is left. */
  consumeAsk(subjectId: string): Promise<{ ok: boolean; allowance: Allowance }>;
  /** Give back the last consumed ask (e.g. the AI call failed). */
  refundAsk(subjectId: string): Promise<void>;
  /**
   * Check and consume one ask from every subject together (all or nothing) — the route uses this
   * with the visitor-cookie and IP subjects. Returns a release function that refunds exactly this
   * reservation, or null when any subject has nothing left.
   */
  reserveAsk(subjectIds: readonly string[]): Promise<(() => Promise<void>) | null>;
  /** Future coupon hook: add credits from a source such as "coupon:ABC123". Not exposed via any route yet. */
  addCredits(subjectId: string, amount: number, source: string): Promise<Allowance>;
}
