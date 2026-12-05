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
  /** Future coupon hook: add credits from a source such as "coupon:ABC123". Not exposed via any route yet. */
  addCredits(subjectId: string, amount: number, source: string): Promise<Allowance>;
}
