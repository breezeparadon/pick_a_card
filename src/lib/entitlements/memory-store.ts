import { TIME_ZONE } from "@/lib/config";
import type { Allowance, EntitlementStore } from "./types";

const calendar = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

type DailyUsage = { date: string; used: number };
type Subject = {
  daily: DailyUsage;
  credits: number;
  refunds: (() => void)[];
};

export class MemoryEntitlementStore implements EntitlementStore {
  private readonly subjects = new Map<string, Subject>();
  private readonly now: () => Date;
  readonly dailyLimit: number;

  constructor({ dailyLimit, now = () => new Date() }: { dailyLimit: number; now?: () => Date }) {
    this.dailyLimit = dailyLimit;
    this.now = now;
  }

  private subject(id: string, date: string): Subject {
    let subject = this.subjects.get(id);
    if (!subject) {
      subject = { daily: { date, used: 0 }, credits: 0, refunds: [] };
      this.subjects.set(id, subject);
    }
    if (subject.daily.date !== date) subject.daily = { date, used: 0 };
    return subject;
  }

  private remaining(subject: Subject): number {
    return this.dailyLimit - subject.daily.used + subject.credits;
  }

  private allowance(subject: Subject): Allowance {
    // Bangkok is UTC+07:00 year-round.
    const nextMidnight = Date.parse(`${subject.daily.date}T00:00:00+07:00`) + 86_400_000;
    return {
      dailyLimit: this.dailyLimit,
      usedToday: subject.daily.used,
      credits: subject.credits,
      remaining: this.remaining(subject),
      resetsAt: new Date(nextMidnight).toISOString(),
    };
  }

  private take(subject: Subject): () => void {
    const daily = subject.daily;
    if (daily.used < this.dailyLimit) {
      daily.used++;
      return () => { daily.used--; };
    }
    subject.credits--;
    return () => { subject.credits++; };
  }

  async getAllowance(subjectId: string): Promise<Allowance> {
    return this.allowance(this.subject(subjectId, calendar.format(this.now())));
  }

  async consumeAsk(subjectId: string): Promise<{ ok: boolean; allowance: Allowance }> {
    const subject = this.subject(subjectId, calendar.format(this.now()));
    const ok = this.remaining(subject) > 0;
    if (ok) {
      subject.refunds.push(this.take(subject));
      if (subject.refunds.length > 20) subject.refunds.shift();
    }
    return { ok, allowance: this.allowance(subject) };
  }

  async refundAsk(subjectId: string): Promise<void> {
    this.subjects.get(subjectId)?.refunds.pop()?.();
  }

  async addCredits(subjectId: string, amount: number, source: string): Promise<Allowance> {
    if (!Number.isSafeInteger(amount) || amount < 0) throw new Error(`Invalid credit amount from ${source}`);
    const subject = this.subject(subjectId, calendar.format(this.now()));
    subject.credits += amount;
    return this.allowance(subject);
  }

  async reserveAsk(subjectIds: readonly string[]): Promise<(() => Promise<void>) | null> {
    const date = calendar.format(this.now());
    const subjects = subjectIds.map((id) => this.subject(id, date));
    if (subjects.some((subject) => this.remaining(subject) <= 0)) return null;
    const refunds = subjects.map((subject) => this.take(subject));
    return async () => {
      for (const refund of refunds) refund();
    };
  }
}
