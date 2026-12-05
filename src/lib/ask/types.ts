/** /api/ask contract — lead-owned. Shared by the route handler and the client. */
import type { CardId, Position, Topic } from "@/content/types";

export interface AskCard {
  id: CardId;
  reversed: boolean;
  position: Position;
}

/** POST /api/ask body. */
export interface AskRequest {
  question: string;
  topic: Topic;
  cards: AskCard[];
}

export type AskErrorCode = "daily_limit" | "quota_exhausted" | "not_configured" | "bad_request" | "unknown";

/** POST /api/ask response (status 200 for ok, 400/429/503/500 otherwise — body always this shape). */
export type AskResponse =
  | { ok: true; answer: string; remaining: number }
  | { ok: false; error: AskErrorCode; remaining?: number };

/** GET /api/ask response — how many asks this visitor has left. */
export interface AskStatus {
  remaining: number;
  dailyLimit: number;
  enabled: boolean;
}
