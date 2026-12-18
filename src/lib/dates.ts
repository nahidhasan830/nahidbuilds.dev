import { addMonths, differenceInMonths, format, parseISO } from "date-fns";

export function parseMonth(month: string): Date {
  return parseISO(`${month}-01`);
}

export function endOfPhase(endMonth: string | null, now: Date): Date {
  return endMonth ? addMonths(parseMonth(endMonth), 1) : now;
}

export function formatRange(startMonth: string, endMonth: string | null) {
  const start = format(parseMonth(startMonth), "MMM yyyy");
  const end = endMonth ? format(parseMonth(endMonth), "MMM yyyy") : "now";
  return `${start} – ${end}`;
}

export function formatDuration(startMonth: string, endMonth: string | null) {
  const end = endMonth ? parseMonth(endMonth) : new Date();
  const totalMonths = differenceInMonths(end, parseMonth(startMonth));
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (totalMonths < 1) return "<1 mo";
  if (years === 0) return `${months} mo`;
  if (months === 0) return `${years} yr`;
  return `${years} yr ${months} mo`;
}
