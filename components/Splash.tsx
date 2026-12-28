"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Plane } from "lucide-react";
import Bokeh from "./Bokeh";
import { site } from "@/lib/config";

const NAME = "OpsWorkspace";
const SEEN_KEY = "yw-splash";
const LIFT_AT = 2900;
const LIFT_TIME = 850;
const FILL_DELAY = 200;
const FILL_TIME = 2300;

/** Flight status lines, each shown for its window in seconds from the start of the splash. */
const PHASES = [
  { text: "Boarding", at: 0, len: 0.85 },
  { text: "Engines on", at: 0.85, len: 0.85 },
  { text: "Cleared for takeoff", at: 1.7, len: 0.85 },
  { text: "Cruising", at: 2.55, len: 1.4 },
];

/** Sparks that burst out from the point where the plane lands. */
const SPARKS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  return { dx: Math.round(Math.cos(a) * 70), dy: Math.round(Math.sin(a) * 70) };
});

/** Soft clouds that drift across the sky at different speeds. */
const CLOUDS = [
  { top: "14%", size: 280, duration: 10, delay: 0, opacity: 0.2 },
  { top: "34%", size: 200, duration: 7, delay: -2, opacity: 0.14 },
  { top: "62%", size: 360, duration: 13, delay: -5, opacity: 0.12 },
];

/**
 * First-load splash, shown once per browser session. The script in app/layout.tsx adds `splash-on`
 * to <html> before first paint when the splash should show; that displays this overlay and pauses
 * the hero's animations until the overlay lifts. With reduced motion, or after the splash has been
 * seen this session, the class is never set and this component renders nothing.
 */
export default function Splash() {
  const [gone, setGone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [pct, setPct] = useState(0);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("splash-on")) {
      setGone(true);
      return;
    }
    root.classList.add("modal-open");
    let isLeaving = false;
    let liftTimer: ReturnType<typeof setTimeout> | undefined;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    let frame = 0;

    const start = performance.now() + FILL_DELAY;
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / FILL_TIME, 0), 1);
      setPct(Math.round(t * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const finish = () => {
      root.classList.remove("splash-on", "modal-open");
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* storage unavailable: the splash may show again on the next load */
      }
      setGone(true);
    };
    const lift = () => {
      if (isLeaving) return;
      isLeaving = true;
      cancelAnimationFrame(frame);
      setPct(100);
      setLeaving(true);
      doneTimer = setTimeout(finish, LIFT_TIME);
    };

    liftTimer = setTimeout(lift, LIFT_AT);
    skipRef.current = () => {
      clearTimeout(liftTimer);
      lift();
    };
    return () => {
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (gone) return null;

  return (
    <div className="splash" data-leaving={leaving ? "true" : "false"} role="status" aria-label={`Loading ${NAME}`}>
      <div aria-hidden className="splash-clouds">
        {CLOUDS.map((c, i) => (
          <span
            key={i}
            className="splash-cloud"
            style={{
              top: c.top,
              width: c.size,
              height: c.size * 0.42,
              opacity: c.opacity,
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`,
            }}
          />
        ))}
      </div>
      <Bokeh layer="far" />
      <div className="splash-stage">
        <div className="splash-route" aria-hidden>
          <svg viewBox="0 0 600 300" className="splash-trail">
            <path pathLength={100} d="M 0 260 C 150 40, 380 300, 600 30" />
          </svg>
          <span className="splash-burst">
            {SPARKS.map((s, i) => (
              <span key={i} style={{ "--dx": `${s.dx}px`, "--dy": `${s.dy}px` } as CSSProperties} />
            ))}
          </span>
          <Plane className="splash-plane" />
        </div>
        <p className="splash-name" aria-hidden>
          {NAME.split("").map((c, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {c}
            </span>
          ))}
        </p>
        <span className="sr-only">{NAME}</span>
        <p className="splash-tag" aria-hidden>
          Ops Project Workspace
        </p>
        <p className="splash-tag" aria-hidden>
          by {site.author}
        </p>
        <div className="splash-bar" aria-hidden>
          <span />
        </div>
        <div className="splash-meta" aria-hidden>
          <span className="splash-status">
            {PHASES.map((p) => (
              <span key={p.text} style={{ "--at": `${p.at}s`, "--len": `${p.len}s` } as CSSProperties}>
                {p.text}
              </span>
            ))}
          </span>
          <span className="splash-pct">{pct}%</span>
        </div>
      </div>
      <button type="button" className="splash-skip" onClick={() => skipRef.current()}>
        Skip
      </button>
    </div>
  );
}
