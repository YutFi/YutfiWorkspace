// Nationwide public holidays of Malaysia, shown in the date readout on the hero.
// This is a local list, so the site needs no external API at runtime.
// Source: https://www.officeholidays.com/countries/malaysia (2026 and 2027).
// State-only holidays (for example Deepavali, Thaipusam, Gawai, Krismas in Sabah) are not included.
// Add the next year's dates here each year.

export interface Holiday {
  /** Calendar date as YYYY-MM-DD. */
  date: string;
  name: string;
}

export const publicHolidays: Holiday[] = [
  { date: "2026-02-17", name: "Chinese New Year" },
  { date: "2026-02-18", name: "Chinese New Year Holiday" },
  { date: "2026-03-20", name: "Hari Raya Aidilfitri Holiday" },
  { date: "2026-03-21", name: "Hari Raya Aidilfitri" },
  { date: "2026-03-22", name: "Hari Raya Aidilfitri Holiday" },
  { date: "2026-03-23", name: "Hari Raya Aidilfitri Holiday" },
  { date: "2026-05-01", name: "Labour Day" },
  { date: "2026-05-27", name: "Hari Raya Haji" },
  { date: "2026-05-31", name: "Wesak Day" },
  { date: "2026-06-01", name: "Birthday of the Agong" },
  { date: "2026-06-17", name: "Awal Muharram" },
  { date: "2026-08-25", name: "Maulidur Rasul" },
  { date: "2026-08-31", name: "National Day" },
  { date: "2026-09-16", name: "Malaysia Day" },
  { date: "2026-12-25", name: "Christmas Day" },
  { date: "2027-02-06", name: "Chinese New Year" },
  { date: "2027-02-07", name: "Chinese New Year Holiday" },
  { date: "2027-03-10", name: "Hari Raya Aidilfitri" },
  { date: "2027-03-11", name: "Hari Raya Aidilfitri Holiday" },
  { date: "2027-05-01", name: "Labour Day" },
  { date: "2027-05-17", name: "Hari Raya Haji" },
  { date: "2027-05-20", name: "Wesak Day" },
  { date: "2027-06-06", name: "Awal Muharram" },
  { date: "2027-06-07", name: "Birthday of the Agong" },
  { date: "2027-08-15", name: "Maulidur Rasul" },
  { date: "2027-08-31", name: "National Day" },
  { date: "2027-09-16", name: "Malaysia Day" },
  { date: "2027-12-25", name: "Christmas Day" },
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
