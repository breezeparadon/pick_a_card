import { z } from "zod";
import { CARD_BY_ID } from "@/content/cards";
import { TOPICS, type CardId } from "@/content/types";
import { ASK_MAX_CHARS } from "@/lib/config";
import type { AskRequest } from "./types";

const card = z.object({
  id: z.custom<CardId>((id) => typeof id === "string" && CARD_BY_ID.has(id as CardId)),
  reversed: z.boolean(),
  position: z.enum(["single", "past", "present", "future"]),
});

export const askRequestSchema = z.object({
  question: z.string().trim().min(1).max(ASK_MAX_CHARS),
  topic: z.enum(TOPICS),
  cards: z.array(card)
    .refine((cards) => cards.length === 1 || cards.length === 3)
    .refine((cards) => new Set(cards.map(({ id }) => id)).size === cards.length),
}) satisfies z.ZodType<AskRequest>;
