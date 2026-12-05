import type { CardId, CardReading, ReadingMap } from "../types";
import { MAJOR_READINGS } from "./major";
import { SWORDS_PENTACLES_READINGS } from "./swords-pentacles";
import { WANDS_CUPS_READINGS } from "./wands-cups";

export const READINGS: ReadingMap = {
  ...MAJOR_READINGS,
  ...WANDS_CUPS_READINGS,
  ...SWORDS_PENTACLES_READINGS,
};

export function getReading(id: CardId): CardReading | undefined {
  return READINGS[id];
}
