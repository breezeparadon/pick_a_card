import { PLANET_COLORS } from "@/content/colors";
import { DAILY_POOLS } from "@/content/daily/pools";
import { DAILY_TOPICS, type BirthDay, type DailyLevel, type DailyTopic, type TaksaRole } from "@/content/types";
import { BIRTH_DAY_PLANET, WEEKDAY_PLANET, roleOf, seeded, taksaFor, zonedDate } from "@/lib/taksa/taksa";

const BASE_LEVEL: Record<TaksaRole, DailyLevel> = {
  si: 5,
  det: 4,
  montri: 4,
  ayu: 4,
  boriwan: 3,
  utsaha: 3,
  mula: 3,
  kalakini: 2,
};

const LUCKY_TIMES = ["06:00–08:00", "09:00–11:00", "13:00–15:00", "16:00–18:00", "19:00–21:00"] as const;
export const DAILY_DETAIL_TOPICS = DAILY_TOPICS.filter((topic) => topic !== "overall");

function pickText(pool: string[], random: number) {
  return pool[Math.floor(random * pool.length)] ?? "";
}

export function dailyReading(birthDay: BirthDay, now: Date, pools = DAILY_POOLS) {
  const { key: dateKey, weekday } = zonedDate(now);
  const todayPlanet = WEEKDAY_PLANET[weekday];
  const role = roleOf(BIRTH_DAY_PLANET[birthDay], todayPlanet);
  const dailyTaksa = taksaFor(todayPlanet);

  const topicLevels = DAILY_DETAIL_TOPICS.map((topic) => {
    const jitter = Math.floor(seeded(dateKey, birthDay, topic) * 3) - 1;
    const level = Math.min(5, Math.max(1, BASE_LEVEL[role] + jitter)) as DailyLevel;
    return [topic, level] as const;
  });
  const overall = Math.round(
    topicLevels.reduce((sum, [, level]) => sum + level, 0) / topicLevels.length,
  ) as DailyLevel;
  const levels = Object.fromEntries([["overall", overall], ...topicLevels]) as Record<DailyTopic, DailyLevel>;
  const texts = Object.fromEntries(DAILY_TOPICS.map((topic) => [
    topic,
    pickText(pools.topics[topic][levels[topic]], seeded(dateKey, birthDay, topic, "text")),
  ])) as Record<DailyTopic, string>;

  return {
    dateKey,
    weekday,
    todayPlanet,
    role,
    levels,
    texts,
    advice: pickText(pools.advice[overall], seeded(dateKey, birthDay, "advice")),
    relation: pools.relation[role],
    luckyNumber: 1 + Math.floor(seeded(dateKey, birthDay, "number") * 99),
    luckyTime: LUCKY_TIMES[Math.floor(seeded(dateKey, birthDay, "time") * LUCKY_TIMES.length)],
    luckyColors: PLANET_COLORS[dailyTaksa.si],
    avoidColors: PLANET_COLORS[dailyTaksa.kalakini],
  };
}
