"use client";

import { useEffect, useState } from "react";
import { holidayOn, localDateKey } from "@/lib/holidays";

const TICKS = Array.from({ length: 12 }, (_, i) => i * 30);

/** Small analog clock face. Hands use rotation, so the second hand moves once a second. */
function AnalogClock({ now }: { now: Date }) {
  const sec = now.getSeconds();
  const min = now.getMinutes() + sec / 60;
  const hour = (now.getHours() % 12) + min / 60;

  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden>
      <circle cx="20" cy="20" r="19" fill="rgba(7,20,40,.55)" stroke="#5bb8f5" strokeOpacity="0.5" strokeWidth="1" />
      {TICKS.map((deg) => (
        <line
          key={deg}
          x1="20"
          y1="2.5"
          x2="20"
          y2={deg % 90 === 0 ? "5.5" : "4"}
          transform={`rotate(${deg} 20 20)`}
          stroke="#5bb8f5"
          strokeOpacity={deg % 90 === 0 ? 0.9 : 0.45}
          strokeWidth={deg % 90 === 0 ? 1.2 : 0.8}
        />
      ))}
      <line x1="20" y1="20" x2="20" y2="11" transform={`rotate(${hour * 30} 20 20)`} stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="20" x2="20" y2="6" transform={`rotate(${min * 6} 20 20)`} stroke="#5bb8f5" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="20" y1="23" x2="20" y2="4" transform={`rotate(${sec * 6} 20 20)`} stroke="#f59e0b" strokeWidth="0.7" strokeLinecap="round" />
      <circle cx="20" cy="20" r="1.4" fill="#5bb8f5" />
    </svg>
  );
}

/** Analog and digital clock, today's date, and today's public holiday when there is one. */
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
    <div className="flex items-center gap-3">
      <AnalogClock now={now} />
      <div className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-white/70 tabular-nums">
        <p>{dateText}</p>
        <p>
          <time dateTime={`${localDateKey(now)}T${now.toTimeString().slice(0, 8)}`}>{timeText}</time>
        </p>
        {holiday && <p className="text-amber-200">Public holiday: {holiday.name}</p>}
      </div>
    </div>
  );
}
