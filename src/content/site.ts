/** ALL visible UI copy — lead-owned, builders read-only. Card readings live in ./readings. */
import type { Position, SpreadKind, Topic } from "./types";

export const brand = {
  wordmark: "Pick a Card",
  nameTh: "เปิดไพ่ ถามใจ",
  tagline: "ไพ่ทาโรต์ใต้แสงจันทร์สีชมพู",
  metaTitle: "Pick a Card — เปิดไพ่ทาโรต์ ถามใจ",
  metaDescription:
    "เลือกไพ่ทาโรต์ 1 หรือ 3 ใบ อ่านคำทำนายเรื่องความรัก การงาน การเงิน แล้วถามต่อกับ AI ได้ ฟรี",
};

export const nav = {
  home: "หน้าแรก",
  start: "เริ่มเปิดไพ่",
};

export const landing = {
  hero: {
    eyebrow: "ทาโรต์ · ความรัก · การงาน · การเงิน",
    title: "เปิดไพ่ ถามใจ",
    subtitle: "หลับตา นึกถึงคำถามในใจ แล้วให้ไพ่ใต้แสงจันทร์สีชมพูเล่าเรื่องที่ใจคุณอยากได้ยิน",
    cta: "เริ่มเปิดไพ่",
    scrollHint: "เลื่อนลงเพื่อสับไพ่",
  },
  steps: {
    eyebrow: "วิธีเล่น",
    title: "สามขั้น ใต้แสงเทียน",
    items: [
      { n: "01", title: "เลือกเรื่องที่อยากรู้", body: "ความรัก การงาน การเงิน หรือดวงทั่วไป แล้วเลือกว่าจะเปิด 1 ใบ หรือ 3 ใบ" },
      { n: "02", title: "สับไพ่ แล้วเลือกด้วยใจ", body: "ไพ่ 78 ใบจะถูกสับและกางออก แตะใบที่รู้สึกว่าใช่ ไม่ต้องคิดนาน" },
      { n: "03", title: "อ่านคำทำนาย", body: "ไพ่จะพลิกเผยความหมาย ทั้งด้านตั้งและกลับหัว พร้อมคำแนะนำที่ทำได้จริง" },
    ],
  },
  ask: {
    eyebrow: "ยังสงสัยอยู่ใช่ไหม",
    title: "ถามต่อได้อีก กับแม่มด AI ที่อ่านไพ่ของคุณ",
    body: "หลังเปิดไพ่ พิมพ์คำถามเพิ่มได้ AI จะตอบโดยอิงจากไพ่ที่คุณได้ ฟรีวันละไม่กี่คำถาม",
  },
  deck: {
    eyebrow: "ไพ่ทั้งสำรับ",
    title: "78 ใบ 78 เรื่องเล่า",
  },
  cta: {
    title: "พร้อมฟังเสียงไพ่หรือยัง",
    body: "ใช้เวลาไม่ถึงนาที ไม่ต้องสมัคร ไม่ต้องล็อกอิน",
    button: "เริ่มเปิดไพ่เลย",
  },
};

export const footer = {
  disclaimer: "คำทำนายมีไว้เพื่อความบันเทิงและการทบทวนตัวเอง โปรดใช้วิจารณญาณในการตัดสินใจเรื่องสำคัญ",
  credit: "ภาพไพ่: Rider–Waite–Smith (1909) วาดโดย Pamela Colman Smith — สาธารณสมบัติ",
  madeWith: "ทำด้วยความรักใต้แสงจันทร์",
};

export const topics: Record<Topic, { label: string; hint: string; emoji: string }> = {
  general: { label: "ดวงทั่วไป", hint: "ภาพรวมช่วงนี้ของคุณ", emoji: "🌙" },
  love: { label: "ความรัก", hint: "คนที่ใช่ คนที่ผ่านมา และหัวใจคุณ", emoji: "🎀" },
  work: { label: "การงาน", hint: "งาน การเรียน และเส้นทางข้างหน้า", emoji: "🗝️" },
  money: { label: "การเงิน", hint: "รายรับ รายจ่าย และโชคลาภ", emoji: "✨" },
};

export const spreads: Record<SpreadKind, { label: string; hint: string; count: number }> = {
  one: { label: "ไพ่ 1 ใบ", hint: "คำตอบเดียว ชัด ๆ", count: 1 },
  three: { label: "ไพ่ 3 ใบ", hint: "อดีต · ปัจจุบัน · อนาคต", count: 3 },
};

export const positions: Record<Position, { label: string; intro: string }> = {
  single: { label: "คำตอบของคุณ", intro: "ไพ่ใบนี้คือสิ่งที่ใจคุณกำลังต้องการรู้" },
  past: { label: "อดีต", intro: "สิ่งที่ผ่านมาและยังส่งผลถึงตอนนี้" },
  present: { label: "ปัจจุบัน", intro: "พลังงานที่อยู่รอบตัวคุณในตอนนี้" },
  future: { label: "อนาคต", intro: "ทิศทางที่กำลังจะมาถึง ถ้าคุณเดินต่อแบบนี้" },
};

export const reading = {
  steps: {
    topic: { title: "อยากรู้เรื่องอะไร", subtitle: "เลือกหนึ่งเรื่องที่อยู่ในใจตอนนี้" },
    spread: { title: "จะเปิดกี่ใบดี", subtitle: "1 ใบสำหรับคำตอบเร็ว 3 ใบสำหรับเรื่องราวเต็ม ๆ" },
    shuffle: { title: "กำลังสับไพ่…", subtitle: "หายใจลึก ๆ แล้วนึกถึงคำถามของคุณ", skip: "ข้าม" },
    pick: {
      title: "เลือกไพ่ด้วยใจ",
      subtitleOne: "แตะไพ่ 1 ใบที่ดึงดูดคุณที่สุด",
      subtitleThree: "แตะไพ่ 3 ใบ ตามลำดับ อดีต → ปัจจุบัน → อนาคต",
      picked: (n: number, total: number) => `เลือกแล้ว ${n}/${total}`,
      cardLabel: (i: number) => `ไพ่คว่ำใบที่ ${i}`,
    },
    reveal: { title: "ไพ่ของคุณ", tapToFlip: "แตะเพื่อเปิดไพ่", revealAll: "เปิดทั้งหมด" },
    result: { title: "คำทำนาย", adviceLabel: "คำแนะนำ", keywordsLabel: "คำสำคัญ" },
  },
  orientation: { upright: "ด้านตั้ง", reversed: "กลับหัว" },
  back: "ย้อนกลับ",
  next: "ถัดไป",
  restart: "เปิดไพ่ใหม่",
  missingReading: "คำทำนายของไพ่ใบนี้กำลังจะมาเร็ว ๆ นี้",
};

export const ask = {
  title: "ถามต่อกับแม่มด AI",
  subtitle: "พิมพ์คำถามที่ยังค้างในใจ AI จะตอบโดยอิงจากไพ่ที่คุณเพิ่งเปิด",
  placeholder: "เช่น ควรทักเขาไปก่อนไหม / เดือนหน้าควรเปลี่ยนงานหรือยัง",
  submit: "ถามเลย",
  loading: "แม่มดกำลังอ่านไพ่…",
  remaining: (n: number) => `เหลือคำถามฟรีวันนี้ ${n} ข้อ`,
  tooLong: (max: number) => `คำถามยาวเกิน ${max} ตัวอักษร`,
  empty: "พิมพ์คำถามก่อนนะ",
  errors: {
    daily_limit: "วันนี้ถามครบโควต้าฟรีแล้ว พรุ่งนี้กลับมาถามใหม่นะ",
    quota_exhausted: "แม่มด AI พักเหนื่อยอยู่ (โควต้าของระบบหมดชั่วคราว) ลองใหม่อีกสักพักนะ",
    not_configured: "ระบบถาม AI ยังไม่เปิดใช้งาน",
    bad_request: "คำถามไม่ถูกต้อง ลองพิมพ์ใหม่อีกครั้งนะ",
    unknown: "มีบางอย่างผิดพลาด ลองใหม่อีกครั้งนะ",
  },
  disclaimer: "คำตอบจาก AI อาจไม่ถูกต้องเสมอไป ใช้เพื่อความบันเทิงนะ",
};

export const share = {
  button: "บันทึกรูปไว้แชร์",
  generating: "กำลังสร้างรูป…",
  done: "บันทึกรูปแล้ว",
  failed: "สร้างรูปไม่สำเร็จ ลองใหม่อีกครั้งนะ",
  imageFooter: "เปิดไพ่ของคุณเองได้ที่ Pick a Card",
  fileName: "pick-a-card.png",
};
