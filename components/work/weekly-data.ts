import data from "@/content/data/internsearch-history.json";

export type Week = { start: string; count: number };

const weeks: readonly Week[] = Object.entries(data.perWeek).map(([start, count]) => ({ start, count }));

/** The first week is one day long and holds everything that was already open, so it is drawn apart from the rest. */
export const firstWeek = weeks[0];
export const laterWeeks = weeks.slice(1);
export const allWeeks = weeks;
export const total = data.uniqueListings;
export const companies = data.companies;
export const firstDay = data.firstSnapshot.slice(0, 10);
export const lastDay = data.lastSnapshot.slice(0, 10);
export const peakIndex = laterWeeks.reduce((best, w, i) => (w.count > laterWeeks[best].count ? i : best), 0);
export const bySource: readonly { name: string; count: number }[] = data.sources.map(([name, count]) => ({
  name: name === "CareersPage" ? "Career pages" : String(name),
  count: Number(count),
}));

/** Commas by hand: the server and the browser must agree on every character. */
export function thousands(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+$)/g, ",");
}
