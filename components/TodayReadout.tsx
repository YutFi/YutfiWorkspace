"use client";

import { useEffect, useState } from "react";
import { holidayOn, localDateKey } from "@/lib/holidays";

/** Today's date and live local time, plus today's public holiday when there is one. */
export default function TodayReadout() {
  const [now, setNow] = useState<Date | null>(null);

  // Render nothing on the server, then start the clock in the browser (avoids a hydration mismatch).
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) return null;

  const dateText = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(now);
  const timeText = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  }).format(now);
  const holiday = holidayOn(now);

  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/70 tabular-nums">
      <span>{dateText}</span>
      <span className="mx-2 text-white/20">|</span>
      <time dateTime={`${localDateKey(now)}T${now.toTimeString().slice(0, 8)}`}>{timeText}</time>
      {holiday && (
        <>
          <span className="mx-2 text-white/20">|</span>
          <span className="text-amber-200">Public holiday: {holiday.name}</span>
        </>
      )}
    </p>
  );
}
