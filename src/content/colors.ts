import type { BirthDay, LuckyColor, Planet, TaksaRole } from "./types";

/** Traditional planet colours (ทักษา). Real cloth colours — swatch hexes live here, not in components. */
export const PLANET_COLORS: Record<Planet, LuckyColor[]> = {
  sun: [{ name: "แดง", hex: "#c62a3a" }],
  moon: [{ name: "เหลือง", hex: "#f2c94c" }, { name: "ครีม", hex: "#efe3c2" }],
  mars: [{ name: "ชมพู", hex: "#f27ca8" }],
  mercury: [{ name: "เขียว", hex: "#3a9d5d" }],
  jupiter: [{ name: "ส้ม", hex: "#f08a3c" }, { name: "แสด", hex: "#e0662a" }],
  venus: [{ name: "ฟ้า", hex: "#7cc3ea" }, { name: "น้ำเงิน", hex: "#2f5fb3" }],
  saturn: [{ name: "ม่วง", hex: "#7b4fb8" }, { name: "ดำ", hex: "#1f1b24" }],
  rahu: [{ name: "เทา", hex: "#8a8794" }, { name: "น้ำตาล", hex: "#7a5236" }],
};

export const PLANET_NAMES: Record<Planet, string> = {
  sun: "อาทิตย์", moon: "จันทร์", mars: "อังคาร", mercury: "พุธ", jupiter: "พฤหัสบดี", venus: "ศุกร์", saturn: "เสาร์", rahu: "ราหู",
};

/** What wearing each role's colour supports. Order = display order on /colors. */
export const ROLE_INFO: Record<TaksaRole, { name: string; label: string; body: string }> = {
  det: { name: "เดช", label: "การงาน อำนาจ", body: "เสริมความน่าเชื่อถือ งานเดินหน้า ผู้คนรับฟัง" },
  si: { name: "ศรี", label: "การเงิน โชคลาภ", body: "เสริมเรื่องเงินทอง ค้าขาย และโชคเล็ก ๆ ระหว่างวัน" },
  montri: { name: "มนตรี", label: "ผู้ใหญ่เมตตา", body: "เสริมการได้รับความช่วยเหลือ คุยกับผู้ใหญ่ราบรื่น" },
  utsaha: { name: "อุตสาหะ", label: "ความขยัน", body: "เสริมแรงใจ ทำงานหนักได้ไม่เหนื่อยง่าย" },
  ayu: { name: "อายุ", label: "สุขภาพ", body: "เสริมความสดชื่น พลังกายใจดี" },
  boriwan: { name: "บริวาร", label: "คนรอบตัว", body: "เสริมเรื่องเพื่อน ครอบครัว และลูกน้อง" },
  mula: { name: "มูละ", label: "ความมั่นคง", body: "เสริมทรัพย์สิน บ้าน และเรื่องที่ต้องสร้างอย่างมั่นคง" },
  kalakini: { name: "กาลกิณี", label: "ควรเลี่ยง", body: "สีที่ไม่ส่งเสริมในวันนี้ ถ้าเลี่ยงได้ก็ดี" },
};
export const ROLE_ORDER: readonly TaksaRole[] = ["det", "si", "montri", "utsaha", "ayu", "boriwan", "mula", "kalakini"];

export const BIRTH_DAYS: readonly BirthDay[] = ["sun", "mon", "tue", "wed", "wedNight", "thu", "fri", "sat"];
export const BIRTH_DAY_NAMES: Record<BirthDay, string> = {
  sun: "วันอาทิตย์", mon: "วันจันทร์", tue: "วันอังคาร", wed: "วันพุธ (กลางวัน)", wedNight: "วันพุธ (กลางคืน)",
  thu: "วันพฤหัสบดี", fri: "วันศุกร์", sat: "วันเสาร์",
};
export const WEEKDAY_NAMES = ["วันอาทิตย์", "วันจันทร์", "วันอังคาร", "วันพุธ", "วันพฤหัสบดี", "วันศุกร์", "วันเสาร์"] as const;
