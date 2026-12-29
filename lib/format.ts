const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/*
 * Written out rather than left to Intl: Node and browsers ship different locale data
 * ("Sep" or "Sept"), and a mismatch would break hydration. Dates are read as plain
 * calendar dates, so they can't slip a day in another time zone.
 */
function parts(iso: string): { year: string; month: number; day?: number } {
  const [year = "", month = "1", day] = iso.slice(0, 10).split("-");
  return { year, month: Number(month) - 1, day: day ? Number(day) : undefined };
}

function monthName(month: number, form: "long" | "short"): string {
  const name = LONG[month] ?? "";
  return form === "long" ? name : name.slice(0, 3);
}

/** "30 November 2026", or "30 Nov 2026" when short. "2026-11" gives "November 2026" or "Nov 2026". */
export function formatDate(iso: string, form: "long" | "short" = "long"): string {
  const { year, month, day } = parts(iso);
  return [day, monthName(month, form), year].filter(Boolean).join(" ");
}

/** "2026-02" and "2026-04" give "Feb to Apr 2026". "present" gives `present`, which is "now" unless told otherwise. */
export function formatRange(start: string, end: string, present = "now"): string {
  if (end === "present") return `${formatDate(start.slice(0, 7), "short")} to ${present}`;
  const a = parts(start);
  const b = parts(end);
  const last = formatDate(end.slice(0, 7), "short");
  if (a.year === b.year && a.month === b.month) return last;
  const first = a.year === b.year ? monthName(a.month, "short") : formatDate(start.slice(0, 7), "short");
  return `${first} to ${last}`;
}
