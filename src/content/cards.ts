import { DECK_PATH } from "@/lib/config";
import type { CardId, Suit, TarotCard } from "./types";

const MAJOR: [en: string, th: string][] = [
  ["The Fool", "คนเขลา"],
  ["The Magician", "นักมายากล"],
  ["The High Priestess", "นักบวชหญิง"],
  ["The Empress", "จักรพรรดินี"],
  ["The Emperor", "จักรพรรดิ"],
  ["The Hierophant", "พระสังฆราช"],
  ["The Lovers", "คู่รัก"],
  ["The Chariot", "รถศึก"],
  ["Strength", "พลัง"],
  ["The Hermit", "ฤๅษี"],
  ["Wheel of Fortune", "กงล้อแห่งโชคชะตา"],
  ["Justice", "ความยุติธรรม"],
  ["The Hanged Man", "คนถูกแขวน"],
  ["Death", "ความตาย"],
  ["Temperance", "ความพอดี"],
  ["The Devil", "ปีศาจ"],
  ["The Tower", "หอคอย"],
  ["The Star", "ดวงดาว"],
  ["The Moon", "ดวงจันทร์"],
  ["The Sun", "ดวงอาทิตย์"],
  ["Judgement", "การพิพากษา"],
  ["The World", "โลก"],
];

const SUITS: { suit: Suit; en: string; th: string }[] = [
  { suit: "wands", en: "Wands", th: "ไม้เท้า" },
  { suit: "cups", en: "Cups", th: "ถ้วย" },
  { suit: "swords", en: "Swords", th: "ดาบ" },
  { suit: "pentacles", en: "Pentacles", th: "เหรียญ" },
];

const RANKS: [en: string, th: string][] = [
  ["Ace", "เอซ"],
  ["Two", "สอง"],
  ["Three", "สาม"],
  ["Four", "สี่"],
  ["Five", "ห้า"],
  ["Six", "หก"],
  ["Seven", "เจ็ด"],
  ["Eight", "แปด"],
  ["Nine", "เก้า"],
  ["Ten", "สิบ"],
  ["Page", "เด็กรับใช้"],
  ["Knight", "อัศวิน"],
  ["Queen", "ราชินี"],
  ["King", "ราชา"],
];

const pad = (n: number) => String(n).padStart(2, "0");
const img = (id: string) => `${DECK_PATH}/${id}.webp`;

export const CARDS: readonly TarotCard[] = [
  ...MAJOR.map(([nameEn, nameTh], number): TarotCard => {
    const id = `major-${pad(number)}` as CardId;
    return { id, arcana: "major", suit: null, number, nameEn, nameTh, image: img(id) };
  }),
  ...SUITS.flatMap(({ suit, en, th }) =>
    RANKS.map(([rankEn, rankTh], i): TarotCard => {
      const number = i + 1;
      const id = `${suit}-${pad(number)}` as CardId;
      return {
        id,
        arcana: "minor",
        suit,
        number,
        nameEn: `${rankEn} of ${en}`,
        nameTh: `${rankTh}${th}`,
        image: img(id),
      };
    }),
  ),
];

export const CARD_BY_ID: ReadonlyMap<CardId, TarotCard> = new Map(CARDS.map((c) => [c.id, c]));

export function getCard(id: CardId): TarotCard {
  const card = CARD_BY_ID.get(id);
  if (!card) throw new Error(`Unknown card id: ${id}`);
  return card;
}
