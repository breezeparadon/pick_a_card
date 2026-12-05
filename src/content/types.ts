/** Content contract — lead-owned. Builders import these types, never redefine them. */

export type Topic = "general" | "love" | "work" | "money";
export const TOPICS: readonly Topic[] = ["general", "love", "work", "money"] as const;

export type Arcana = "major" | "minor";
export type Suit = "wands" | "cups" | "swords" | "pentacles";

/** e.g. "major-00", "wands-01" … "pentacles-14" (01 = Ace, 11 = Page, 12 = Knight, 13 = Queen, 14 = King). */
export type CardId = `major-${string}` | `${Suit}-${string}`;

export interface TarotCard {
  id: CardId;
  arcana: Arcana;
  suit: Suit | null;
  /** 0–21 for major, 1–14 for minor. */
  number: number;
  nameEn: string;
  nameTh: string;
  /** Image path under /public, e.g. "/cards/rws/major-00.webp". */
  image: string;
}

export type Orientation = "upright" | "reversed";

export interface CardReading {
  /** 3–4 short Thai keywords per orientation. */
  keywords: Record<Orientation, string[]>;
  /** 2–3 Thai sentences per topic per orientation. */
  upright: Record<Topic, string>;
  reversed: Record<Topic, string>;
  /** One actionable Thai sentence per orientation. */
  advice: Record<Orientation, string>;
}

export type ReadingMap = Partial<Record<CardId, CardReading>>;

export type SpreadKind = "one" | "three";
export type Position = "single" | "past" | "present" | "future";

export interface DrawnCard {
  card: TarotCard;
  reversed: boolean;
  position: Position;
}

/* ---------- เซียมซี (fortune sticks) ---------- */

export type SiamsiLevel = "excellent" | "good" | "fair" | "caution";
export type SiamsiTopic = "general" | "love" | "work" | "money" | "health" | "travel" | "lost";
export const SIAMSI_TOPICS: readonly SiamsiTopic[] = ["general", "love", "work", "money", "health", "travel", "lost"] as const;
export const SIAMSI_COUNT = 28;

export interface SiamsiStick {
  /** 1–28 */
  number: number;
  level: SiamsiLevel;
  /** Short Thai title, e.g. "จันทร์เต็มดวงหลังเมฆผ่าน". */
  title: string;
  /** Original 4-line Thai verse (กลอน), our own writing. */
  verse: [string, string, string, string];
  /** 1–2 Thai sentences per topic. */
  topics: Record<SiamsiTopic, string>;
  /** One concrete Thai sentence from Misa. */
  advice: string;
}

export type ServiceKey = "tarot" | "siamsi" | "daily" | "colors";
