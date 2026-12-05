import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { askGemini } from "@/lib/ask/gemini";
import { askRequestSchema } from "@/lib/ask/schema";
import type { AskResponse, AskStatus } from "@/lib/ask/types";
import { getEntitlementStore } from "@/lib/entitlements";

const visitorCookie = "pac_vid";
const headers = { "Cache-Control": "private, no-store" };

async function getSubjects(request: Request) {
  const jar = await cookies();
  let visitor = jar.get(visitorCookie)?.value;
  if (!visitor) {
    visitor = randomUUID();
    jar.set(visitorCookie, visitor, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 365 * 24 * 60 * 60,
    });
  }

  // Future coupon credits will attach to the visitor subject.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return [`vid:${visitor}`, `ip:${ip}`] as const;
}

async function getRemaining(subjects: readonly string[]): Promise<number> {
  const store = getEntitlementStore();
  const allowances = await Promise.all(subjects.map((subject) => store.getAllowance(subject)));
  return Math.min(...allowances.map(({ remaining }) => remaining));
}

export async function GET(request: Request) {
  const subjects = await getSubjects(request);
  const enabled = Boolean(process.env.GEMINI_API_KEY);
  const status: AskStatus = {
    remaining: await getRemaining(subjects),
    dailyLimit: getEntitlementStore().dailyLimit,
    enabled,
  };
  return Response.json(status, { headers });
}

function reply(body: AskResponse, status = 200) {
  return Response.json(body, { status, headers });
}

export async function POST(request: Request) {
  const subjects = await getSubjects(request);
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return reply({ ok: false, error: "not_configured" }, 503);

  const parsed = askRequestSchema.safeParse(await request.json().catch(() => undefined));
  if (!parsed.success) return reply({ ok: false, error: "bad_request" }, 400);

  const release = await getEntitlementStore().reserveAsk(subjects);
  if (!release) return reply({ ok: false, error: "daily_limit", remaining: 0 }, 429);

  const result = await askGemini(apiKey, parsed.data);
  if (!result.ok) {
    await release();
    return reply({ ...result, remaining: await getRemaining(subjects) }, result.error === "quota_exhausted" ? 429 : 500);
  }

  return reply({ ...result, remaining: await getRemaining(subjects) });
}
