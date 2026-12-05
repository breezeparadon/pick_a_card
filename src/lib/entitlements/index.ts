import { DEFAULT_ASK_DAILY_LIMIT } from "@/lib/config";
import { MemoryEntitlementStore } from "./memory-store";
import type { EntitlementStore } from "./types";

const globals = globalThis as typeof globalThis & {
  pickACardEntitlements?: EntitlementStore & { readonly dailyLimit: number };
};

export function getEntitlementStore(): EntitlementStore & { readonly dailyLimit: number } {
  const configured = Number(process.env.ASK_DAILY_LIMIT || DEFAULT_ASK_DAILY_LIMIT);
  const dailyLimit = Number.isSafeInteger(configured) && configured >= 0
    ? configured
    : DEFAULT_ASK_DAILY_LIMIT;

  return globals.pickACardEntitlements ??= new MemoryEntitlementStore({ dailyLimit });
}
