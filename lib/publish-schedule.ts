import type { NewsletterIssue } from "@/lib/types";

/** Site publishes on India calendar days. */
export const PUBLISH_TIMEZONE = "Asia/Kolkata";

const MONTHS: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

/** Calendar Y-M-D in Asia/Kolkata for "now". */
export function todayYmd(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: PUBLISH_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Parse magazine dates like "Dec 7, 2026" or ISO strings into Y-M-D. */
export function postDateYmd(date: string): string | null {
  const trimmed = date.trim();
  if (!trimmed) return null;

  const iso = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;

  const mag = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (mag) {
    const month = MONTHS[mag[1].toLowerCase()];
    if (month === undefined) return null;
    const day = String(Number(mag[2])).padStart(2, "0");
    const m = String(month + 1).padStart(2, "0");
    return `${mag[3]}-${m}-${day}`;
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return null;
  return todayYmd(parsed);
}

export function isPostLive(
  post: Pick<NewsletterIssue, "date">,
  now = new Date()
): boolean {
  const ymd = postDateYmd(post.date);
  if (!ymd) return true; // unknown dates stay visible (legacy)
  return ymd <= todayYmd(now);
}

/** Public catalog: hide future-scheduled posts; feature the newest live issue. */
export function applyPublishSchedule(
  posts: NewsletterIssue[],
  now = new Date()
): NewsletterIssue[] {
  const live = posts
    .filter((p) => isPostLive(p, now))
    .sort((a, b) => (b.issueNumber ?? 0) - (a.issueNumber ?? 0));

  if (live.length === 0) return [];

  const topId = live[0]!.id;
  return live.map((p) => ({
    ...p,
    featured: p.id === topId,
  }));
}
