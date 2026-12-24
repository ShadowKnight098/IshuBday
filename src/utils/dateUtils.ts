/**
 * Location-agnostic calendar date helpers.
 * Uses Temporal when available, falling back to local calendar year/month/day arithmetic
 * (never parsing YYYY-MM-DD as a UTC midnight instant, avoiding timezone drift).
 */

export interface PlainCalendarDate {
  year: number;
  month: number; // 1–12
  day: number; // 1–31
}

type TemporalLike = {
  Now?: { plainDateISO?: () => PlainCalendarDate & { toString: () => string } };
};

export function getTodayLocal(): PlainCalendarDate {
  const temporal = (globalThis as unknown as { Temporal?: TemporalLike }).Temporal;
  const plain = temporal?.Now?.plainDateISO?.();
  if (plain) {
    return { year: plain.year, month: plain.month, day: plain.day };
  }
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

export function parsePlainDate(isoDate: string): PlainCalendarDate {
  const [y, m, d] = isoDate.split('-').map(Number);
  return {
    year: y || 2026,
    month: m || 1,
    day: d || 1,
  };
}

function toDayEpoch(date: PlainCalendarDate): number {
  return Math.floor(Date.UTC(date.year, date.month - 1, date.day) / 86_400_000);
}

export function daysBetweenPlainDates(from: PlainCalendarDate, to: PlainCalendarDate): number {
  return toDayEpoch(to) - toDayEpoch(from);
}

export function addDaysToPlainDate(date: PlainCalendarDate, delta: number): PlainCalendarDate {
  const d = new Date(Date.UTC(date.year, date.month - 1, date.day + delta));
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
  };
}

export function formatPlainDate(date: PlainCalendarDate): string {
  const display = new Date(date.year, date.month - 1, date.day);
  return display.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortPlainDate(date: PlainCalendarDate): string {
  const display = new Date(date.year, date.month - 1, date.day);
  return display.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function isSameDay(a: PlainCalendarDate, month: number, day: number): boolean {
  return a.month === month && a.day === day;
}

export function getUnlockedReasonDay(startDateIso: string, bonusPreviewDays = 0): number {
  const start = parsePlainDate(startDateIso);
  const today = getTodayLocal();
  const diff = daysBetweenPlainDates(start, today);
  const naturalDay = diff < 0 ? 1 : diff + 1;
  return Math.min(365, Math.max(1, naturalDay + bonusPreviewDays));
}

export function getDaysUntilNextBirthday(month: number, day: number): number {
  const today = getTodayLocal();
  if (isSameDay(today, month, day)) return 0;
  let next: PlainCalendarDate = { year: today.year, month, day };
  let diff = daysBetweenPlainDates(today, next);
  if (diff < 0) {
    next = { year: today.year + 1, month, day };
    diff = daysBetweenPlainDates(today, next);
  }
  return diff;
}

export function getCountdownToMidnight(): { hours: number; minutes: number; seconds: number } {
  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
  const diffMs = Math.max(0, nextMidnight.getTime() - now.getTime());
  const totalSec = Math.floor(diffMs / 1000);
  return {
    hours: Math.floor(totalSec / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}
