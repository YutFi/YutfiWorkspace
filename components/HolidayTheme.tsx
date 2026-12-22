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

/** Holiday artwork, drawn as SVG. Only the holidays listed here get a picture; the rest keep the icon. */
export function HolidayArt() {
  const holiday = useActiveHoliday();
  if (!holiday) return null;
  if (holiday.theme === "aidilfitri") return <Ketupat />;
  if (holiday.theme === "nuzul") return <QuranBook />;
  return null;
}

function Ketupat() {
  // Ketupat: a woven rice cake hung from a string, the traditional Hari Raya symbol.
  return (
    <svg viewBox="0 0 120 150" aria-hidden className="holiday-art pointer-events-none absolute bottom-10 right-6 w-24 sm:w-32">
      <line x1="60" y1="0" x2="60" y2="22" stroke="#bbf7d0" strokeWidth="2" />
      <polygon points="60,22 100,64 60,106 20,64" fill="#ecfccb" stroke="#65a30d" strokeWidth="2" strokeLinejoin="round" />
      <path d="M40 43 L80 85 M80 43 L40 85 M60 22 L60 106 M20 64 L100 64" stroke="#84cc16" strokeWidth="2" opacity="0.7" />
      <path d="M20 64 L60 22 L100 64 L60 106 Z" fill="none" stroke="#65a30d" strokeWidth="1.5" />
      <line x1="60" y1="106" x2="60" y2="140" stroke="#bbf7d0" strokeWidth="2" />
      <polygon points="60,140 66,146 60,150 54,146" fill="#86efac" />
    </svg>
  );
}

function QuranBook() {
  // The Quran, an open book, with a crescent and star for Nuzul Al-Quran.
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="holiday-art pointer-events-none absolute bottom-10 right-6 w-24 sm:w-32">
      <path d="M60 40 Q40 30 12 38 L12 98 Q40 90 60 100 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />
      <path d="M60 40 Q80 30 108 38 L108 98 Q80 90 60 100 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 52 L52 58 M18 64 L52 70 M18 76 L52 82 M68 58 L102 52 M68 70 L102 64 M68 82 L102 76" stroke="#d97706" strokeWidth="1.2" opacity="0.55" />
      <path d="M52 6 a 11 11 0 1 0 0 22 a 9 9 0 1 1 0 -22 Z" fill="#fde68a" />
      <path d="M86 10 l 2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5 -2.4 -4.5 2.4 .9 -5 -3.6 -3.5 5 -.7 Z" fill="#fde68a" />
    </svg>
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
