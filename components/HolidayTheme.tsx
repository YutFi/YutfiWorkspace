"use client";

import { useEffect, useState, type ReactElement } from "react";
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

// ---- Holiday artwork (SVG). Each holiday with a picture has one entry in ART below. ----

const C = 60;

/** Points of a star with `n` points, centred on (cx, cy). */
function starPoints(cx: number, cy: number, outer: number, inner: number, n: number): string {
  return Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

/** Lines radiating from the centre, from radius `inner` to `outer`. */
function rays(count: number, inner: number, outer: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return {
      x1: C + inner * Math.cos(a),
      y1: C + inner * Math.sin(a),
      x2: C + outer * Math.cos(a),
      y2: C + outer * Math.sin(a),
    };
  });
}

/** Position of every artwork, bottom right of the hero, above the radar. */
function Frame({ children, viewBox = "0 0 120 120" }: { children: React.ReactNode; viewBox?: string }) {
  return (
    <svg viewBox={viewBox} aria-hidden className="holiday-art pointer-events-none absolute bottom-10 right-6 w-24 sm:w-32">
      {children}
    </svg>
  );
}

function Ketupat() {
  // Ketupat: a woven rice cake hung from a string, the Hari Raya symbol.
  return (
    <Frame viewBox="0 0 120 150">
      <line x1="60" y1="0" x2="60" y2="22" stroke="#bbf7d0" strokeWidth="2" />
      <polygon points="60,22 100,64 60,106 20,64" fill="#ecfccb" stroke="#65a30d" strokeWidth="2" strokeLinejoin="round" />
      <path d="M40 43 L80 85 M80 43 L40 85 M60 22 L60 106 M20 64 L100 64" stroke="#84cc16" strokeWidth="2" opacity="0.7" />
      <line x1="60" y1="106" x2="60" y2="140" stroke="#bbf7d0" strokeWidth="2" />
      <polygon points="60,140 66,146 60,150 54,146" fill="#86efac" />
    </Frame>
  );
}

function QuranBook() {
  // The Quran, an open book, with a crescent and star for Nuzul Al-Quran.
  return (
    <Frame>
      <path d="M60 40 Q40 30 12 38 L12 98 Q40 90 60 100 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />
      <path d="M60 40 Q80 30 108 38 L108 98 Q80 90 60 100 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 52 L52 58 M18 64 L52 70 M18 76 L52 82 M68 58 L102 52 M68 70 L102 64 M68 82 L102 76" stroke="#d97706" strokeWidth="1.2" opacity="0.55" />
      <path d="M52 6 a 11 11 0 1 0 0 22 a 9 9 0 1 1 0 -22 Z" fill="#fde68a" />
      <polygon points={starPoints(90, 14, 7, 3, 5)} fill="#fde68a" />
    </Frame>
  );
}

function Fireworks() {
  // Fireworks burst for New Year's Day.
  return (
    <Frame>
      {rays(12, 14, 40).map((r, i) => (
        <line key={i} {...r} stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
      ))}
      <circle cx={C} cy={C} r="6" fill="#fbbf24" />
    </Frame>
  );
}

function Vel() {
  // The vel (spear) carried at Thaipusam.
  return (
    <Frame>
      <line x1="60" y1="108" x2="60" y2="34" stroke="#c4b5fd" strokeWidth="3" strokeLinecap="round" />
      <polygon points="60,6 71,34 49,34" fill="#ddd6fe" stroke="#a78bfa" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="60" cy="50" r="5" fill="#a78bfa" />
      <line x1="42" y1="108" x2="78" y2="108" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
    </Frame>
  );
}

function Lantern() {
  // Red lantern for Chinese New Year.
  return (
    <Frame>
      <line x1="60" y1="0" x2="60" y2="18" stroke="#fbbf24" strokeWidth="2" />
      <rect x="36" y="18" width="48" height="8" rx="2" fill="#fbbf24" />
      <ellipse cx="60" cy="62" rx="30" ry="38" fill="#dc2626" stroke="#fbbf24" strokeWidth="2" />
      <path d="M48 26 Q60 62 48 98 M60 24 V100 M72 26 Q60 62 72 98" stroke="#fbbf24" strokeWidth="1.2" fill="none" opacity="0.6" />
      <rect x="36" y="98" width="48" height="8" rx="2" fill="#fbbf24" />
      <path d="M54 106 L52 118 M60 106 L60 120 M66 106 L68 118" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
    </Frame>
  );
}

function Gear() {
  // Cog for Labour Day.
  return (
    <Frame>
      <g transform="translate(60 60)">
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x="-7" y="-50" width="14" height="24" rx="3" fill="#fb7185" transform={`rotate(${i * 45})`} />
        ))}
        <circle r="34" fill="#fb7185" />
        <circle r="12" fill="#fff1f2" />
      </g>
    </Frame>
  );
}

function Cube() {
  // The Kaaba, for Hari Raya Haji.
  return (
    <Frame>
      <rect x="22" y="26" width="76" height="76" rx="3" fill="#1f2937" stroke="#facc15" strokeWidth="2" />
      <rect x="22" y="52" width="76" height="8" fill="#facc15" />
      <rect x="50" y="68" width="20" height="34" fill="#374151" stroke="#facc15" strokeWidth="1.5" />
    </Frame>
  );
}

function Lotus() {
  // Lotus flower for Wesak Day.
  return (
    <Frame>
      {[-50, -25, 0, 25, 50].map((a) => (
        <ellipse key={a} cx={C} cy="58" rx="13" ry="36" fill="#fbcfe8" stroke="#f472b6" strokeWidth="1.5" opacity="0.9" transform={`rotate(${a} ${C} 58)`} />
      ))}
      <circle cx={C} cy="58" r="8" fill="#fde047" />
    </Frame>
  );
}

function CrownArt() {
  // Crown for the Agong's Birthday.
  return (
    <Frame>
      <path d="M22 84 L18 40 L42 58 L60 28 L78 58 L102 40 L98 84 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2" strokeLinejoin="round" />
      <rect x="22" y="84" width="76" height="12" rx="2" fill="#eab308" />
      <circle cx="18" cy="40" r="4" fill="#fef08a" />
      <circle cx="60" cy="28" r="4" fill="#fef08a" />
      <circle cx="102" cy="40" r="4" fill="#fef08a" />
    </Frame>
  );
}

function Mosque() {
  // Mosque dome with minarets for Awal Muharram.
  return (
    <Frame>
      <rect x="8" y="50" width="8" height="50" fill="#0e7490" />
      <rect x="104" y="50" width="8" height="50" fill="#0e7490" />
      <polygon points="8,50 12,36 16,50" fill="#0e7490" />
      <polygon points="104,50 108,36 112,50" fill="#0e7490" />
      <path d="M20 100 L20 66 Q20 30 60 30 Q100 30 100 66 L100 100 Z" fill="#67e8f9" stroke="#0e7490" strokeWidth="2" />
      <path d="M60 14 a 6 6 0 1 0 0 12 a 5 5 0 1 1 0 -12 Z" fill="#fde68a" />
    </Frame>
  );
}

function StarBurst() {
  // Eight-point star for the Prophet Muhammad's Birthday.
  return (
    <Frame>
      <polygon points={starPoints(C, C, 44, 20, 8)} fill="#a7f3d0" stroke="#34d399" strokeWidth="2" strokeLinejoin="round" />
      <circle cx={C} cy={C} r="6" fill="#ecfdf5" />
    </Frame>
  );
}

function FlagArt() {
  // The Malaysian flag, for Merdeka Day.
  const h = 80 / 14;
  return (
    <Frame>
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x="8" y={20 + i * h} width="104" height={h} fill={i % 2 === 0 ? "#dc2626" : "#ffffff"} />
      ))}
      <rect x="8" y="20" width="52" height={h * 7} fill="#1e3a8a" />
      <circle cx="26" cy="40" r="10" fill="#facc15" />
      <circle cx="30" cy="38" r="8.5" fill="#1e3a8a" />
      <polygon points={starPoints(44, 40, 6, 2.6, 5)} fill="#facc15" />
    </Frame>
  );
}

function ThreeStars() {
  // Three stars over a wave, for Malaysia Day.
  return (
    <Frame>
      <polygon points={starPoints(30, 52, 14, 5.5, 5)} fill="#fde047" />
      <polygon points={starPoints(60, 40, 18, 7, 5)} fill="#fde047" />
      <polygon points={starPoints(90, 52, 14, 5.5, 5)} fill="#fde047" />
      <path d="M10 92 Q60 72 110 92" stroke="#60a5fa" strokeWidth="4" fill="none" strokeLinecap="round" />
    </Frame>
  );
}

function Diya() {
  // Oil lamp with a flame, for Deepavali.
  return (
    <Frame>
      <path d="M60 14 C70 30 68 40 60 42 C52 40 50 30 60 14 Z" fill="#fde047" stroke="#f59e0b" strokeWidth="1.5" />
      <path d="M18 58 Q60 98 102 58 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" strokeLinejoin="round" />
      <rect x="46" y="56" width="28" height="6" fill="#c2410c" />
      <path d="M40 98 L80 98" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" />
    </Frame>
  );
}

function Shield() {
  // Shield with a star, for the Sultan of Selangor's Birthday.
  return (
    <Frame>
      <path d="M30 20 H90 V64 Q90 92 60 104 Q30 92 30 64 Z" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="2" strokeLinejoin="round" />
      <polygon points={starPoints(C, 60, 20, 9, 5)} fill="#fde047" />
    </Frame>
  );
}

/** Artwork per holiday theme. Christmas has no picture here: its snowfall is the artwork (see Snowfall). */
const ART: Partial<Record<HolidayThemeKey, () => ReactElement>> = {
  newyear: Fireworks,
  thaipusam: Vel,
  cny: Lantern,
  nuzul: QuranBook,
  aidilfitri: Ketupat,
  labour: Gear,
  haji: Cube,
  wesak: Lotus,
  agong: CrownArt,
  muharram: Mosque,
  maulid: StarBurst,
  merdeka: FlagArt,
  malaysia: ThreeStars,
  deepavali: Diya,
  selangor: Shield,
};

/** Holiday artwork for the hero, shown bottom right while the holiday's theme is active. */
export function HolidayArt() {
  const holiday = useActiveHoliday();
  if (!holiday) return null;
  const Art = ART[holiday.theme];
  return Art ? <Art /> : null;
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
