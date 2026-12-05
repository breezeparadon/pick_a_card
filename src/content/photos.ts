/**
 * Stock photography (Unsplash License) — lead-owned content contract.
 * Files live in /public/img/photos; credits in /public/img/photos/SOURCES.json.
 * Photos are mood only: never present a person in a photo as "แม่มดมิสะ".
 */
export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const p = (file: string, alt: string, width: number, height: number): Photo => ({
  src: `/img/photos/${file}.webp`, alt, width, height,
});

export const photos = {
  heroTarotCandle: p("hero-tarot-candle", "ไพ่ทาโรต์วางบนโต๊ะไม้ข้างเทียนที่จุดไว้", 2400, 1600),
  tarotCandle: p("tarot-candle", "ไพ่ทาโรต์หลายใบกระจายอยู่ข้างแสงเทียน", 1600, 1067),
  tarotScatter: p("tarot-scatter", "ไพ่ทาโรต์ภาพสีสดกองซ้อนกัน", 1600, 2406),
  moonCrescent: p("moon-crescent", "พระจันทร์เสี้ยวบนท้องฟ้ามืด", 1600, 1200),
  moonCrescentTall: p("moon-crescent-2", "พระจันทร์เสี้ยวกลางความมืด", 1600, 2400),
  candleSingle: p("candle-single", "เทียนเล่มเดียวส่องแสงในห้องมืด", 1600, 2400),
  candleBokeh: p("candle-bokeh", "เทียนที่จุดไว้ท่ามกลางแสงไฟเบลอ", 1600, 2398),
  candleStick: p("candle-stick", "เทียนบนเชิงเทียนในความมืด", 1600, 2400),
  crystalBall: p("crystal-ball", "ลูกแก้วสะท้อนแสงไฟยามค่ำ", 1600, 1087),
  crystalBallTall: p("crystal-ball-2", "ลูกแก้วบนขาตั้งสะท้อนภาพห้องกลับหัว", 1600, 2187),
  incenseCoils: p("incense-coils", "ธูปขดสีแดงแขวนอยู่ในศาลเจ้า", 1600, 2400),
  incenseTemple: p("incense-temple", "ควันธูปลอยขึ้นหน้าศาลเจ้า", 1600, 1067),
  incenseSticks: p("incense-sticks", "ธูปปักอยู่ในกระถางขี้เถ้า", 1600, 1067),
  bookQuill: p("book-quill", "ปากกาขนนกวางบนสมุดปกหนังเก่า", 1600, 1067),
} satisfies Record<string, Photo>;
