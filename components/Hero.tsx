import { ArrowDown, FileText, Plane, Workflow } from "lucide-react";
import CountUp from "./CountUp";
import HudReadout from "./HudReadout";
import TodayReadout from "./TodayReadout";
import { HolidayIcon, HolidayTint, Snowfall } from "./HolidayTheme";
import TypedHeadline from "./TypedHeadline";
import { site } from "@/lib/config";
import HeroSlideshow from "./HeroSlideshow";
import PointerSpotlight from "./PointerSpotlight";
import HeroProgress from "./HeroProgress";
import Bokeh from "./Bokeh";
import { heroImages } from "@/lib/heroImages";

export interface HeroStat {
  label: string;
  value: number;
  /** 0 to 1: how much of the dial arc is filled. */
  fraction: number;
}

const R = 34;
const C = 2 * Math.PI * R; // 213.6

function Dial({ stat }: { stat: HeroStat }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-[84px] w-[84px] shrink-0">
        <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="42" cy="42" r={R} fill="none" stroke="rgba(91,184,245,.18)" strokeWidth="3" />
          <circle
            cx="42" cy="42" r={R} fill="none" stroke="#5bb8f5" strokeWidth="3" strokeLinecap="round"
            className="dial-arc"
            style={{ strokeDashoffset: C * (1 - Math.min(Math.max(stat.fraction, 0), 1)) }}
          />
          <circle cx="42" cy="42" r="42" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1" strokeDasharray="1 5.9" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-2xl font-semibold tabular-nums text-white">
          <CountUp value={stat.value} />
        </span>
      </div>
      <span className="max-w-[6rem] text-xs uppercase leading-snug tracking-wider text-white/60">{stat.label}</span>
    </div>
  );
}

export default function Hero({
  stats,
  flows = [],
  reports = [],
}: {
  stats: HeroStat[];
  flows?: { label: string; url: string }[];
  reports?: { label: string; url: string }[];
}) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 text-white"
    >
      {/* searchlight that follows the pointer, and the scroll position that drives the cover's depth */}
      <PointerSpotlight />
      <HeroProgress />

      {/* background photos (see data/hero-images.json) drift slower than the text as you scroll */}
      <div className="hero-bg absolute inset-0">
        <HeroSlideshow images={heroImages} />
      </div>
      {/* soft out-of-focus light discs, far layer behind the text */}
      <Bokeh layer="far" />

      {/* holiday colour wash (empty on ordinary weeks) */}
      <HolidayTint />
      <Snowfall />

      {/* starfield, two depths with slow parallax */}
      <div aria-hidden className="parallax absolute inset-x-0 -top-10 h-[130%]" style={{ "--speed": 0.12 } as React.CSSProperties}>
        <div className="stars-far twinkle-a absolute inset-0" />
      </div>
      <div aria-hidden className="parallax absolute inset-x-0 -top-10 h-[130%]" style={{ "--speed": 0.25 } as React.CSSProperties}>
        <div className="stars-near twinkle-b absolute inset-0" />
      </div>

      {/* drifting engineering grid */}
      <div
        aria-hidden
        className="grid-drift absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage:
            "linear-gradient(#5bb8f5 1px, transparent 1px), linear-gradient(90deg, #5bb8f5 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* floating glow orbs */}
      <div aria-hidden className="orb-a absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-accent/20 blur-3xl" />
      <div aria-hidden className="orb-b absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-navy-700/60 blur-3xl" />

      {/* contrails */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="contrail" style={{ top: "78%", animationDelay: "1s" }} />
        <span className="contrail" style={{ top: "92%", width: 200, animationDelay: "6.5s" }} />
      </div>

      {/* animated flight path */}
      <div aria-hidden className="absolute right-6 top-16 hidden h-[300px] w-[600px] lg:block">
        <svg viewBox="0 0 600 300" className="h-full w-full">
          <path d="M 0 260 C 150 40, 380 300, 600 30" fill="none" stroke="#5bb8f5" strokeOpacity="0.45" strokeWidth="1.5" className="flight-path" />
        </svg>
        <div className="plane absolute left-0 top-0 text-sky-accent">
          <Plane className="h-6 w-6" />
        </div>
      </div>

      {/* radar */}
      <div aria-hidden className="absolute bottom-10 right-16 hidden opacity-80 xl:block">
        <div className="radar">
          <span className="radar-sweep" />
          <span className="blip" style={{ left: "68%", top: "30%", animationDelay: "1.2s" }} />
          <span className="blip" style={{ left: "35%", top: "62%", animationDelay: "3.6s" }} />
          <span className="blip" style={{ left: "58%", top: "76%", animationDelay: "5.6s" }} />
        </div>
      </div>

      {/* HUD corner brackets */}
      <span aria-hidden className="hud-corner left-5 top-20 border-l border-t" />
      <span aria-hidden className="hud-corner right-5 top-20 border-r border-t" />
      <span aria-hidden className="hud-corner bottom-5 left-5 border-b border-l" />
      <span aria-hidden className="hud-corner bottom-5 right-5 border-b border-r" />

      {/* near layer: discs drift in front of the photo and move more on scroll */}
      <Bokeh layer="near" />

      <div className="relative flex flex-1 items-center">
      <div className="hero-depth relative mx-auto w-full max-w-6xl px-5 py-20 sm:py-24">
        <div className="fade-up flex flex-wrap items-start justify-between gap-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-accent"><HolidayIcon />OpsWorkspace</p>
          <TodayReadout />
        </div>
        <h1 className="fade-up mt-4 text-4xl font-semibold tracking-tight sm:text-6xl [animation-delay:100ms]">
          <span className="text-shimmer"><TypedHeadline text="Ops Project Workspace" /></span>
        </h1>
        <p className="fade-up mt-2 text-sm text-white/60 [animation-delay:150ms]">by {site.author}</p>
        <p className="fade-up mt-5 max-w-2xl text-lg text-white/75 [animation-delay:200ms]">
          A collection of my projects, development work and technical explorations.
        </p>

        <div className="fade-up mt-10 flex flex-wrap gap-x-8 gap-y-5 [animation-delay:300ms]">
          {stats.map((s) => (
            <Dial key={s.label} stat={s} />
          ))}
        </div>

        <div className="fade-up mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:400ms]">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-sky-accent px-5 py-3 text-sm font-semibold text-navy-950 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg"
          >
            View projects <ArrowDown className="bob h-4 w-4" aria-hidden />
          </a>
          <HudReadout />
        </div>

        {flows.length > 0 && (
          <div className="fade-up mt-10 [animation-delay:500ms]">
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">Flows</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {flows.map((f) => (
                <a
                  key={f.url}
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Open ${f.label}`}
                  className="inline-flex items-center gap-2 rounded-md border border-sky-accent/40 bg-white/5 px-3 py-2 text-sm text-white transition duration-200 hover:-translate-y-0.5 hover:border-sky-accent hover:bg-sky-accent/20"
                >
                  <Workflow className="h-4 w-4 text-sky-accent" aria-hidden />
                  {f.label}
                </a>
              ))}
            </div>
          </div>
        )}

        {reports.length > 0 && (
          <div className="fade-up mt-10 [animation-delay:500ms]">
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">Reports</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {reports.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Open ${r.label} report`}
                  className="inline-flex items-center gap-2 rounded-md border border-sky-accent/40 bg-white/5 px-3 py-2 text-sm text-white transition duration-200 hover:-translate-y-0.5 hover:border-sky-accent hover:bg-sky-accent/20"
                >
                  <FileText className="h-4 w-4 text-sky-accent" aria-hidden />
                  {r.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
      </div>

      {/* scroll cue: fades out as soon as you start to scroll */}
      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="hero-cue absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] uppercase tracking-[0.3em]"
      >
        Scroll
        <span aria-hidden className="hero-cue-track relative h-7 w-4 rounded-full border">
          <span className="scroll-dot absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-sky-accent" />
        </span>
      </a>

      {/* wavy lower edge that drifts sideways and leads into the light Projects section */}
      <div aria-hidden className="hero-wave pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-hidden sm:h-24">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="h-full w-[200%] max-w-none">
          <path d="M0 60 C240 0 480 120 720 60 S1200 0 1440 60 C1680 0 1920 120 2160 60 S2640 0 2880 60 L2880 120 L0 120 Z" />
        </svg>
      </div>
    </section>
  );
}
