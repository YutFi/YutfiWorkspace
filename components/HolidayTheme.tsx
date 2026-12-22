"use client";

import { useEffect, useState } from "react";
import { Crown, Flag, Flame, LucideIcon, MoonStar, Snowflake, Sparkles, Star, Sun } from "lucide-react";
import { activeHoliday, type Holiday, type HolidayThemeKey } from "@/lib/holidays";

/** Accent colour and icon for each holiday theme. Every key must be listed here (checked by tsc). */
const THEMES: Record<HolidayThemeKey, { accent: string; Icon: LucideIcon }> = {
  newyear: { accent: "#fbbf24", Icon: Sparkles },
  thaipusam: { accent: "#c4b5fd", Icon: Star },
  cny: { accent: "#f87171", Icon: Flame },
  nuzul: { accent: "#6ee7b7", Icon: Star },
  aidilfitri: { accent: "#86efac", Icon: MoonStar },
  labour: { accent: "#fb7185", Icon: Sun },
  haji: { accent: "#5eead4", Icon: MoonStar },
  wesak: { accent: "#fde047", Icon: Sun },
  agong: { accent: "#facc15", Icon: Crown },
  muharram: { accent: "#67e8f9", Icon: MoonStar },
  maulid: { accent: "#a7f3d0", Icon: Star },
  merdeka: { accent: "#f87171", Icon: Flag },
  malaysia: { accent: "#60a5fa", Icon: Flag },
  deepavali: { accent: "#fb923c", Icon: Sparkles },
  selangor: { accent: "#93c5fd", Icon: Crown },
  christmas: { accent: "#fca5a5", Icon: Snowflake },
};

/** The holiday whose theme is showing now. Checked on load and every minute, so it changes at midnight. */
function useActiveHoliday(): Holiday | undefined {
  const [holiday, setHoliday] = useState<Holiday | undefined>(undefined);

  useEffect(() => {
    const update = () => setHoliday(activeHoliday(new Date()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return holiday;
}

/** Small holiday icon that sits in front of the hero's "YutfiWorkspace" line. Empty on ordinary weeks. */
export function HolidayIcon() {
  const holiday = useActiveHoliday();
  if (!holiday) return null;
  const { accent, Icon } = THEMES[holiday.theme];
  return <Icon className="mr-2 inline-block h-4 w-4 align-[-2px]" style={{ color: accent }} aria-hidden />;
}

/** Soft colour wash over the hero in the holiday's accent. Nothing on ordinary weeks. */
export function HolidayTint() {
  const holiday = useActiveHoliday();
  if (!holiday) return null;
  const { accent } = THEMES[holiday.theme];
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
      style={{ background: `radial-gradient(ellipse at 85% 5%, ${accent}33, transparent 55%)` }}
    />
  );
}

/** Falling snowflakes for Christmas week. Stops when the user prefers reduced motion (see globals.css). */
export function Snowfall() {
  const holiday = useActiveHoliday();
  const [flakes, setFlakes] = useState<{ left: number; size: number; delay: number; duration: number; drift: number }[]>([]);

  useEffect(() => {
    setFlakes(
      Array.from({ length: 40 }, () => ({
        left: Math.random() * 100,
        size: 3 + Math.random() * 5,
        delay: -Math.random() * 12,
        duration: 9 + Math.random() * 9,
        drift: (Math.random() - 0.5) * 60,
      })),
    );
  }, []);

  if (!holiday || holiday.theme !== "christmas") return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/** Sets --holiday on <html> so decorative accents (section marks, bars, the scroll plane) take the holiday colour. Sky blue on ordinary weeks. */
export function HolidayAccentVar() {
  const holiday = useActiveHoliday();
  useEffect(() => {
    const root = document.documentElement;
    if (holiday) root.style.setProperty("--holiday", THEMES[holiday.theme].accent);
    else root.style.removeProperty("--holiday");
  }, [holiday]);
  return null;
}
