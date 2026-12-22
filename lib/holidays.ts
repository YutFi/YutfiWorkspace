// Public holidays for the hero readout and the holiday themes.
// Set for Selangor, Malaysia: nationwide holidays plus Selangor's own holidays.
// 2026 is taken from the state table supplied by the site owner (Selangor column).
// 2027 is nationwide only (from https://www.officeholidays.com/countries/malaysia/2027),
// because no Selangor table has been supplied for 2027 yet.
// Add the Selangor table for each new year here.

/** One colour and icon theme per holiday, see components/HolidayTheme.tsx. */
export type HolidayThemeKey =
  | "newyear"
  | "thaipusam"
  | "cny"
  | "nuzul"
  | "aidilfitri"
  | "labour"
  | "haji"
  | "wesak"
  | "agong"
  | "muharram"
  | "maulid"
  | "merdeka"
  | "malaysia"
  | "deepavali"
  | "selangor"
  | "christmas";

export interface Holiday {
  /** Calendar date as YYYY-MM-DD. */
  date: string;
  name: string;
  theme: HolidayThemeKey;
}

/** A holiday's theme shows for this many days: the holiday itself and the six days after it. */
export const THEME_DAYS = 7;

export const publicHolidays: Holiday[] = [
  // 2026, Selangor
  { date: "2026-01-01", name: "New Year's Day", theme: "newyear" },
  { date: "2026-02-01", name: "Thaipusam", theme: "thaipusam" },
  { date: "2026-02-02", name: "Thaipusam Holiday", theme: "thaipusam" },
  { date: "2026-02-17", name: "Chinese New Year", theme: "cny" },
  { date: "2026-02-18", name: "Chinese New Year Holiday", theme: "cny" },
  { date: "2026-03-07", name: "Nuzul Al-Quran", theme: "nuzul" },
  { date: "2026-03-20", name: "Hari Raya Aidilfitri Holiday", theme: "aidilfitri" },
  { date: "2026-03-21", name: "Hari Raya Aidilfitri", theme: "aidilfitri" },
  { date: "2026-03-22", name: "Hari Raya Aidilfitri Holiday", theme: "aidilfitri" },
  { date: "2026-03-23", name: "Hari Raya Aidilfitri Holiday", theme: "aidilfitri" },
  { date: "2026-05-01", name: "Labour Day", theme: "labour" },
  { date: "2026-05-27", name: "Hari Raya Haji", theme: "haji" },
  { date: "2026-05-31", name: "Wesak Day", theme: "wesak" },
  { date: "2026-06-01", name: "Birthday of the Agong", theme: "agong" },
  { date: "2026-06-02", name: "Wesak Day Holiday", theme: "wesak" },
  { date: "2026-06-17", name: "Awal Muharram", theme: "muharram" },
  { date: "2026-08-25", name: "Prophet Muhammad's Birthday", theme: "maulid" },
  { date: "2026-08-31", name: "Merdeka Day", theme: "merdeka" },
  { date: "2026-09-16", name: "Malaysia Day", theme: "malaysia" },
  { date: "2026-11-08", name: "Deepavali", theme: "deepavali" },
  { date: "2026-11-09", name: "Deepavali Holiday", theme: "deepavali" },
  { date: "2026-12-11", name: "Sultan of Selangor's Birthday", theme: "selangor" },
  { date: "2026-12-25", name: "Christmas Day", theme: "christmas" },
  { date: "2026-12-27", name: "Christmas Holiday", theme: "christmas" },
  // 2027, nationwide only
  { date: "2027-02-06", name: "Chinese New Year", theme: "cny" },
  { date: "2027-02-07", name: "Chinese New Year Holiday", theme: "cny" },
  { date: "2027-03-10", name: "Hari Raya Aidilfitri", theme: "aidilfitri" },
  { date: "2027-03-11", name: "Hari Raya Aidilfitri Holiday", theme: "aidilfitri" },
  { date: "2027-05-01", name: "Labour Day", theme: "labour" },
  { date: "2027-05-17", name: "Hari Raya Haji", theme: "haji" },
  { date: "2027-05-20", name: "Wesak Day", theme: "wesak" },
  { date: "2027-06-06", name: "Awal Muharram", theme: "muharram" },
  { date: "2027-06-07", name: "Birthday of the Agong", theme: "agong" },
  { date: "2027-08-15", name: "Prophet Muhammad's Birthday", theme: "maulid" },
  { date: "2027-08-31", name: "Merdeka Day", theme: "merdeka" },
  { date: "2027-09-16", name: "Malaysia Day", theme: "malaysia" },
  { date: "2027-12-25", name: "Christmas Day", theme: "christmas" },
];

/** The viewer's own calendar date as YYYY-MM-DD (local time, not UTC). */
export function localDateKey(d: Date): string {
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

/** The public holiday on this local calendar day, if there is one. */
export function holidayOn(d: Date): Holiday | undefined {
  const key = localDateKey(d);
  return publicHolidays.find((h) => h.date === key);
}

/**
 * The holiday whose theme is showing now: the most recent holiday whose
 * THEME_DAYS window (holiday day plus the six days after) includes today.
 * Returns undefined on ordinary weeks, so the hero keeps its normal look.
 */
export function activeHoliday(d: Date): Holiday | undefined {
  const today = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  let best: { holiday: Holiday; start: number } | undefined;
  for (const h of publicHolidays) {
    const [y, m, day] = h.date.split("-").map(Number);
    const start = new Date(y, m - 1, day).getTime();
    const daysSince = Math.round((today - start) / 86_400_000);
    if (daysSince >= 0 && daysSince < THEME_DAYS && (!best || start > best.start)) {
      best = { holiday: h, start };
    }
  }
  return best?.holiday;
}
