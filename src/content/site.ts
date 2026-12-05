/** ALL visible UI copy — lead-owned, builders read-only. Card readings live in ./readings. */
import type { PhotoKey } from "./photos-key";
import type { Position, ServiceKey, SiamsiLevel, SiamsiTopic, SpreadKind, Topic } from "./types";

export const brand = {
  wordmark: "Pick a Card",
  nameTh: "เปิดไพ่ ถามใจ",
  tagline: "ไพ่ทาโรต์ใต้แสงจันทร์สีชมพู",
  metaTitle: "Pick a Card — เปิดไพ่ทาโรต์ ถามใจ",
  metaDescription:
    "เลือกไพ่ทาโรต์ 1 หรือ 3 ใบ อ่านคำทำนายเรื่องความรัก การงาน การเงิน แล้วถามต่อกับแม่มดมิสะได้ ฟรี",
};

export const servicesSoon = "เร็ว ๆ นี้";

export const nav = {
  home: "หน้าแรก",
  start: "เริ่มเปิดไพ่",
  servicesLabel: "บริการ",
  menu: "เมนู",
};

/**
 * Services shown in the header nav (live only) and the landing services tiles. Add new services here.
 * `icon` is a Lucide icon name rendered by the services UI; `status: "soon"` = shown as a locked "coming soon" tile.
 */
export type ServiceIcon = "cards" | "sticks" | "sun" | "palette";
export const services: {
  key: ServiceKey;
  status: "live" | "soon";
  icon: ServiceIcon;
  photo: PhotoKey;
  label: string;
  href: string;
  title: string;
  subtitle: string;
  body: string;
  cta: string;
}[] = [
  {
    key: "tarot",
    status: "live",
    icon: "cards",
    photo: "tarotCandle",
    label: "ไพ่ทาโรต์",
    href: "/reading",
    title: "ดูดวงไพ่ทาโรต์",
    subtitle: "ถามใจ แล้วให้แม่มดมิสะอ่านไพ่",
    body: "พิมพ์คำถาม เลือกไพ่ 1 หรือ 3 ใบ แล้วแม่มดมิสะจะตอบจากไพ่ที่เปิดได้",
    cta: "เปิดไพ่",
  },
  {
    key: "siamsi",
    status: "live",
    icon: "sticks",
    photo: "incenseCoils",
    label: "เซียมซี",
    href: "/siamsi",
    title: "เสี่ยงเซียมซี",
    subtitle: "เขย่ากระบอก รับคำทำนาย 28 ใบ",
    body: "ตั้งจิต อธิษฐาน แล้วเขย่ากระบอกให้ไม้เสี่ยงทายบอกทาง 28 ใบ 28 คำทำนาย",
    cta: "เขย่าเซียมซี",
  },
  {
    key: "daily",
    status: "soon",
    icon: "sun",
    photo: "moonCrescentTall",
    label: "ดวงรายวัน",
    href: "/daily",
    title: "ดวงรายวัน",
    subtitle: "เช็กดวงวันนี้ตามวันเกิด",
    body: "ดวงประจำวันตามวันเกิดของคุณ",
    cta: "ดูดวงวันนี้",
  },
  {
    key: "colors",
    status: "soon",
    icon: "palette",
    photo: "candleBokeh",
    label: "สีมงคล",
    href: "/colors",
    title: "สีมงคลประจำวัน",
    subtitle: "แต่งตัวเสริมดวงให้ปัง",
    body: "สีเสื้อเสริมดวงประจำวัน",
    cta: "ดูสีมงคล",
  },
];

export const landing = {
  hero: {
    eyebrow: "ทาโรต์ · เซียมซี · ใต้แสงจันทร์",
    title: "ถามใจ ใต้แสงเทียน",
    subtitle: "พิมพ์คำถามที่ค้างในใจ แล้วให้แม่มดมิสะเปิดไพ่ตอบ หรือเขย่าเซียมซีเสี่ยงทาย ฟรี ไม่ต้องสมัคร",
    ctaTarot: "เปิดไพ่ทาโรต์",
    ctaSiamsi: "เสี่ยงเซียมซี",
    scrollHint: "เลื่อนลงเพื่อดูต่อ",
  },
  experience: {
    eyebrow: "เปิดไพ่กับแม่มดมิสะ",
    title: "สี่ขั้น จากคำถามถึงคำตอบ",
    counter: (n: number, total: number) => `${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    items: [
      { title: "พิมพ์คำถามในใจ", body: "เรื่องรัก งาน เงิน หรืออะไรก็ได้ที่อยากรู้ เขียนให้ชัดหนึ่งเรื่อง", photo: "bookQuill" },
      { title: "สับไพ่ แล้วเลือกด้วยใจ", body: "ไพ่ 78 ใบถูกสับและกางออก เลือก 1 ใบ หรือ 3 ใบ อดีต ปัจจุบัน อนาคต", photo: "tarotScatter" },
      { title: "เปิดไพ่ใต้แสงเทียน", body: "ไพ่พลิกเผยความหมาย ทั้งด้านตั้งและกลับหัว", photo: "candleStick" },
      { title: "ฟังคำตอบจากมิสะ", body: "แม่มดมิสะตอบคำถามของคุณจากไพ่ที่เปิดได้ แล้วถามต่อได้อีก", photo: "crystalBallTall" },
    ] as { title: string; body: string; photo: PhotoKey }[],
    cta: "เริ่มพิมพ์คำถาม",
  },
  about: {
    eyebrow: "รู้จักแม่มดมิสะ",
    wordmark: "MISA",
    title: "แม่มดตัวน้อย ผู้อ่านไพ่ด้วยหัวใจ",
    body: [
      "มิสะไม่ได้มาเพื่อทำให้คุณกลัวอนาคต แต่มาเพื่อช่วยให้คุณมองเรื่องที่ค้างในใจได้ชัดขึ้น ไพ่ทุกใบมีทั้งด้านสว่างและด้านที่ต้องระวัง",
      "ทุกคำทำนายจบด้วยสิ่งที่คุณลงมือทำได้จริง เพราะสุดท้ายแล้ว คนที่กำหนดทางเดินของคุณ ก็คือตัวคุณเอง",
    ],
    photos: ["crystalBall", "candleSingle", "moonCrescent"] as PhotoKey[],
  },
  values: {
    title: "ทำไมถึงถามมิสะ",
    items: [
      { title: "ฟรี ไม่ต้องสมัคร", body: "เปิดไพ่และเสี่ยงเซียมซีได้ทันที ไม่ต้องล็อกอิน ไม่เก็บข้อมูลส่วนตัว" },
      { title: "อบอุ่น ไม่ขู่", body: "คำทำนายทุกใบเขียนให้กำลังใจ บอกทั้งโอกาสและสิ่งที่ควรระวัง" },
      { title: "ทำได้จริง", body: "ทุกคำตอบปิดท้ายด้วยคำแนะนำที่ลงมือทำได้ตั้งแต่วันนี้" },
    ],
  },
  siamsiFeature: {
    eyebrow: "อีกหนึ่งบริการ",
    title: "เสี่ยงเซียมซี ใต้ควันธูป",
    body: "ตั้งจิต อธิษฐาน แล้วเขย่ากระบอกจนไม้หล่น 28 ใบ 28 คำกลอน พร้อมคำทำนายเจ็ดเรื่อง",
    cta: "ไปเขย่าเซียมซี",
    photo: "incenseTemple" as PhotoKey,
  },
  steps: {
    eyebrow: "วิธีเล่น",
    title: "สามขั้น ใต้แสงเทียน",
    items: [
      { n: "01", title: "พิมพ์คำถามในใจ", body: "เรื่องความรัก การงาน การเงิน หรืออะไรก็ได้ที่อยากรู้ แล้วเลือกว่าจะเปิด 1 ใบ หรือ 3 ใบ" },
      { n: "02", title: "สับไพ่ แล้วเลือกด้วยใจ", body: "ไพ่ 78 ใบจะถูกสับและกางออก แตะใบที่รู้สึกว่าใช่ ไม่ต้องคิดนาน" },
      { n: "03", title: "ฟังคำตอบจากแม่มดมิสะ", body: "ไพ่จะพลิกเผยความหมาย แล้วแม่มดมิสะจะตอบคำถามของคุณจากไพ่ที่เปิดได้ พร้อมคำแนะนำที่ทำได้จริง" },
    ],
  },
  ask: {
    eyebrow: "ยังสงสัยอยู่ใช่ไหม",
    title: "ถามต่อได้อีก กับแม่มดมิสะผู้อ่านไพ่ของคุณ",
    body: "แม่มดมิสะตอบคำถามของคุณจากไพ่ที่เปิดได้ แล้วยังถามต่อได้อีก ฟรีวันละไม่กี่คำถาม",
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

export const servicesSection = {
  eyebrow: "บริการของมิสะ",
  title: "วันนี้อยากถามแบบไหน",
  body: "เลือกวิธีที่ใจคุณเรียกหา ทุกบริการฟรี ไม่ต้องสมัคร",
  liveCount: (count: number) => `เปิดให้ใช้แล้ว ${count} บริการ`,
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
    question: {
      title: "อยากถามอะไรแม่มดมิสะ",
      subtitle: "พิมพ์คำถามที่อยู่ในใจให้ชัด ๆ หนึ่งเรื่อง แล้วไปเลือกไพ่กัน",
      label: "คำถามของคุณ",
      placeholder: "เช่น เขาคิดยังไงกับเรา หรือ ควรเปลี่ยนงานตอนนี้ไหม",
      topicLabel: "เรื่องที่ถาม",
      examplesLabel: "ไม่รู้จะถามยังไง ลองแบบนี้",
      next: "ไปเลือกไพ่",
    },
    spread: { title: "จะเปิดกี่ใบดี", subtitle: "1 ใบสำหรับคำตอบเร็ว 3 ใบสำหรับเรื่องราวเต็ม ๆ" },
    shuffle: { title: "กำลังสับไพ่…", subtitle: "หายใจลึก ๆ แล้วนึกถึงคำถามของคุณ", skip: "ข้าม" },
    pick: {
      title: "เลือกไพ่ด้วยใจ",
      subtitleOne: "แตะไพ่ 1 ใบที่ดึงดูดคุณที่สุด",
      subtitleThree: "แตะไพ่ 3 ใบ ตามลำดับ อดีต → ปัจจุบัน → อนาคต",
      picked: (n: number, total: number) => `เลือกแล้ว ${n}/${total}`,
      cardLabel: (i: number) => `ไพ่คว่ำใบที่ ${i}`,
      scrollHint: "ปัดซ้ายหรือขวาเพื่อดูไพ่ทั้งสำรับ",
    },
    reveal: { title: "ไพ่ของคุณ", tapToFlip: "แตะเพื่อเปิดไพ่", revealAll: "เปิดทั้งหมด" },
    result: {
      title: "คำทำนาย",
      adviceLabel: "คำแนะนำ",
      keywordsLabel: "คำสำคัญ",
      questionLabel: "คำถามของคุณ",
      cardsLabel: "ความหมายของไพ่แต่ละใบ",
    },
  },
  orientation: { upright: "ด้านตั้ง", reversed: "กลับหัว" },
  back: "ย้อนกลับ",
  next: "ถัดไป",
  restart: "เปิดไพ่ใหม่",
  missingReading: "คำทำนายของไพ่ใบนี้กำลังจะมาเร็ว ๆ นี้",
};

export const ask = {
  title: "แม่มดมิสะตอบคำถามของคุณ",
  subtitle: "พิมพ์คำถามที่ยังค้างในใจ แม่มดมิสะจะตอบโดยอิงจากไพ่ที่คุณเพิ่งเปิด",
  witchName: "แม่มดมิสะ",
  witchStatus: "กำลังอ่านไพ่ของคุณอยู่ใต้แสงจันทร์",
  /** First chat bubble from the witch. cardNames = Thai card names joined with " · ". */
  greeting: (cardNames: string) =>
    `สวัสดีจ้า ไพ่ที่เปิดได้คือ ${cardNames} เดี๋ยวมิสะอ่านให้นะ`,
  /** Shown under the first answer, inviting follow-ups. */
  followUp: "ยังมีอะไรค้างในใจอีกไหม ถามมิสะต่อได้เลยนะ",
  suggestionsLabel: "ลองถามแบบนี้",
  suggestions: {
    general: ["ช่วงนี้ควรระวังเรื่องอะไรที่สุด", "เดือนนี้มีเรื่องดีอะไรรออยู่ไหม", "ควรเริ่มทำอะไรใหม่ไหม"],
    love: ["เขาคิดยังไงกับเรา", "ควรทักเขาไปก่อนไหม", "ความสัมพันธ์นี้จะไปต่อได้ไหม"],
    work: ["ควรเปลี่ยนงานตอนนี้ไหม", "งานที่สมัครไว้มีหวังไหม", "จะคุยกับหัวหน้ายังไงดี"],
    money: ["ช่วงนี้ควรเก็บเงินหรือลงทุน", "จะมีรายรับเพิ่มไหม", "ควรระวังค่าใช้จ่ายเรื่องไหน"],
  } as Record<Topic, string[]>,
  placeholder: "พิมพ์คำถามถึงแม่มด…",
  inputLabel: "พิมพ์คำถามถึงแม่มด",
  submit: "ส่งคำถาม",
  loading: "แม่มดกำลังอ่านไพ่…",
  remaining: (n: number) => `เหลือคำถามฟรีวันนี้ ${n} ข้อ`,
  tooLong: (max: number) => `คำถามยาวเกิน ${max} ตัวอักษร`,
  empty: "พิมพ์คำถามก่อนนะ",
  errors: {
    daily_limit: "วันนี้ถามครบโควต้าฟรีแล้ว พรุ่งนี้กลับมาถามใหม่นะ",
    quota_exhausted: "แม่มดมิสะขอพักสักครู่ ลองถามใหม่อีกสักพักนะ",
    not_configured: "ตอนนี้แม่มดมิสะยังไม่เปิดรับคำถาม",
    bad_request: "คำถามไม่ถูกต้อง ลองพิมพ์ใหม่อีกครั้งนะ",
    unknown: "มีบางอย่างผิดพลาด ลองใหม่อีกครั้งนะ",
  },
  disclaimer: "คำตอบของแม่มดมิสะมีไว้เพื่อความบันเทิง อาจไม่ถูกต้องเสมอไปนะ",
};

export const share = {
  button: "บันทึกรูปไว้แชร์",
  generating: "กำลังสร้างรูป…",
  done: "บันทึกรูปแล้ว",
  failed: "สร้างรูปไม่สำเร็จ ลองใหม่อีกครั้งนะ",
  imageFooter: "เปิดไพ่ของคุณเองได้ที่ Pick a Card",
  fileName: "pick-a-card.png",
};

export const siamsi = {
  metaTitle: "เซียมซี — Pick a Card",
  intro: {
    eyebrow: "เซียมซี",
    title: "ตั้งจิต แล้วเขย่า",
    subtitle: "นึกถึงเรื่องที่อยากรู้ให้ชัด แล้วกดค้างที่กระบอก หรือเขย่ามือถือ จนไม้เสี่ยงทายหล่นออกมาหนึ่งอัน",
  },
  shake: {
    hold: "กดค้างเพื่อเขย่า",
    keyboardHint: "หรือกด Space ค้างไว้",
    phone: "เขย่ามือถือได้เลย",
    enableMotion: "เปิดใช้การเขย่ามือถือ",
    shaking: "กำลังเขย่า…",
    fell: (n: number) => `ไม้หมายเลข ${n} หล่นออกมาแล้ว`,
    open: "แตะไม้เพื่อเปิดใบเซียมซี",
    quick: "เสี่ยงทายเลย",
    cylinderLabel: "กระบอกเซียมซี กดค้างเพื่อเขย่า",
  },
  result: {
    number: (n: number) => `ใบที่ ${n}`,
    levelLabel: "ระดับดวง",
    verseLabel: "คำกลอน",
    topicsLabel: "คำทำนาย",
    adviceLabel: "คำแนะนำจากแม่มดมิสะ",
    again: "เขย่าใหม่",
    toTarot: "ลองเปิดไพ่ทาโรต์ต่อ",
  },
  levels: {
    excellent: { label: "ดีมาก" },
    good: { label: "ดี" },
    fair: { label: "กลาง ๆ" },
    caution: { label: "ควรระวัง" },
  } as Record<SiamsiLevel, { label: string }>,
  topics: {
    general: "ภาพรวม",
    love: "ความรัก",
    work: "การงาน",
    money: "การเงิน",
    health: "สุขภาพ",
    travel: "การเดินทาง",
    lost: "ของหาย",
  } as Record<SiamsiTopic, string>,
};
