import type { Topic } from "@/content/types";

/** Keyword hints per topic (Thai + a little English). Order matters only for ties: love > work > money. */
const KEYWORDS: Record<Exclude<Topic, "general">, readonly string[]> = {
  love: ["รัก", "แฟน", "เขา", "เธอ", "คนคุย", "แอบชอบ", "ชอบ", "คู่", "โสด", "เลิก", "คืนดี", "จีบ", "แต่งงาน", "หัวใจ", "สามี", "ภรรยา", "ทัก", "crush", "love"],
  work: ["งาน", "สมัคร", "สัมภาษณ์", "หัวหน้า", "เจ้านาย", "เพื่อนร่วมงาน", "ลาออก", "เลื่อนตำแหน่ง", "เรียน", "สอบ", "โปรเจ", "ธุรกิจ", "อาชีพ", "บริษัท", "ลูกค้า", "job", "work"],
  money: ["เงิน", "รายได้", "รายรับ", "รายจ่าย", "หนี้", "ลงทุน", "หุ้น", "คริปโต", "โชคลาภ", "หวย", "ลอตเตอรี่", "เก็บออม", "ออม", "ซื้อ", "ขาย", "เงินเดือน", "money"],
};

/** Best-guess reading topic for a free-text question; "general" when nothing matches. Users can override it in the UI. */
export function detectTopic(question: string): Topic {
  const text = question.toLowerCase();
  let best: Topic = "general";
  let bestScore = 0;
  for (const topic of ["love", "work", "money"] as const) {
    const score = KEYWORDS[topic].reduce((sum, word) => sum + (text.includes(word) ? word.length : 0), 0);
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  return best;
}
