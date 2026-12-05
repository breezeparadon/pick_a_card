/** App-wide knobs — lead-owned. Server-only values are read inside server code only. */

/** Folder under /public holding the 78 card faces named <card-id>.webp. Swap for a custom deck. */
export const DECK_PATH = "/cards/rws";

/** Chance that a drawn card comes out reversed. */
export const REVERSED_CHANCE = 0.35;

/** Max length of a user's "ask more" question. */
export const ASK_MAX_CHARS = 300;

/**
 * Gemini model for "ask more". Free-tier model names change often — override with the
 * GEMINI_MODEL env var instead of editing code. Verified working on the free tier 2026-12-05 (~4s);
 * gemini-3.8-flash timed out at 20s in the same test.
 */
export const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";

/** Free questions per visitor per day (Asia/Bangkok day). Override with ASK_DAILY_LIMIT. */
export const DEFAULT_ASK_DAILY_LIMIT = 3;

export const TIME_ZONE = "Asia/Bangkok";
