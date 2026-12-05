import type { BirthDay, Planet, TaksaRole } from "@/content/types";

/** ทักษา ring order (clockwise): อาทิตย์ จันทร์ อังคาร พุธ เสาร์ พฤหัส ราหู ศุกร์. */
export const TAKSA_RING: readonly Planet[] = ["sun", "moon", "mars", "mercury", "saturn", "jupiter", "rahu", "venus"];
export const TAKSA_ROLES: readonly TaksaRole[] = ["boriwan", "ayu", "det", "si", "mula", "utsaha", "montri", "kalakini"];

export const BIRTH_DAY_PLANET: Record<BirthDay, Planet> = {
  sun: "sun", mon: "moon", tue: "mars", wed: "mercury", wedNight: "rahu", thu: "jupiter", fri: "venus", sat: "saturn",
};

/** Planet ruling a calendar weekday (0 = Sunday … 6 = Saturday). Wednesday daytime = mercury. */
export const WEEKDAY_PLANET: readonly Planet[] = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"];

/** Roles for an owner planet: which planet sits in each ทักษา role. */
export function taksaFor(owner: Planet): Record<TaksaRole, Planet> {
  const start = TAKSA_RING.indexOf(owner);
  return Object.fromEntries(
    TAKSA_ROLES.map((role, i) => [role, TAKSA_RING[(start + i) % TAKSA_RING.length]]),
  ) as Record<TaksaRole, Planet>;
}

/** Which role `planet` plays in `owner`'s ทักษา. */
export function roleOf(owner: Planet, planet: Planet): TaksaRole {
  const start = TAKSA_RING.indexOf(owner);
  const index = (TAKSA_RING.indexOf(planet) - start + TAKSA_RING.length) % TAKSA_RING.length;
  return TAKSA_ROLES[index];
}

/** Calendar date parts in a time zone (default Bangkok). */
export function zonedDate(date: Date, timeZone = "Asia/Bangkok") {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" })
    .formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { key: `${get("year")}-${get("month")}-${get("day")}`, weekday };
}

/** Deterministic 32-bit hash → [0, 1). Same inputs → same daily result. */
export function seeded(...parts: (string | number)[]) {
  let h = 2166136261;
  for (const char of parts.join("|")) {
    h ^= char.codePointAt(0)!;
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 15;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  return ((h >>> 0) % 1_000_000) / 1_000_000;
}
