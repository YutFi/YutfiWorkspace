"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Plane } from "lucide-react";
import Bokeh from "./Bokeh";

const NAME = "YutfiWorkspace";
const SEEN_KEY = "yw-splash";
const LIFT_AT = 2400;
const LIFT_TIME = 850;

/**
 * First-load splash, shown once per browser session. The script in app/layout.tsx adds `splash-on`
 * to <html> before first paint when the splash should show; that displays this overlay and pauses
 * the hero's animations until the overlay lifts. With reduced motion, or after the splash has been
 * seen this session, the class is never set and this component renders nothing.
 */
export default function Splash() {
  const [gone, setGone] = useState(false);
  const [leaving, setLeaving] = useState(false);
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
    };
  }, []);

  if (gone) return null;

  return (
    <div className="splash" data-leaving={leaving ? "true" : "false"} role="status" aria-label={`Loading ${NAME}`}>
      <Bokeh layer="far" />
      <div className="splash-stage">
        <div className="splash-route" aria-hidden>
          <svg viewBox="0 0 600 300" className="splash-trail">
            <path pathLength={100} d="M 0 260 C 150 40, 380 300, 600 30" />
          </svg>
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
          My Project Workspace
        </p>
        <div className="splash-bar" aria-hidden>
          <span />
        </div>
      </div>
      <button type="button" className="splash-skip" onClick={() => skipRef.current()}>
        Skip
      </button>
    </div>
  );
}
