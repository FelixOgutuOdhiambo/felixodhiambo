import { EXPERIENCE } from "@/lib/content/experience";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

/** Earliest start date in the experience entries (e.g. "May 2021"). */
export const CAREER_START = EXPERIENCE.map((e) => {
  const [mon, year] = e.start.split(" ");
  return new Date(Number(year), MONTHS.indexOf(mon.slice(0, 3)), 1);
}).reduce((a, b) => (a < b ? a : b));

/** Years since the first role, rounded down to the nearest half year. */
export function yearsOfExperience(now: Date = new Date()): number {
  const months =
    (now.getFullYear() - CAREER_START.getFullYear()) * 12 +
    (now.getMonth() - CAREER_START.getMonth());
  return Math.floor(months / 6) / 2;
}
