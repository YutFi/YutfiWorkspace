"use client";

import { useEffect, useRef } from "react";

/**
 * Publishes --hp on the parent hero section: 0 while the cover fills the screen,
 * rising to 1 once it has scrolled fully away. The value eases towards the scroll position
 * each frame, so the depth effect glides instead of stepping with the wheel. The `.hero-bg`,
 * `.hero-depth`, `.bokeh-*` and `.hero-cue` rules in globals.css read it. Skipped entirely
 * when reduced motion is on, so the cover stays still.
 */
export default function HeroProgress() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el: HTMLElement = host;
    let target = 0;
    let current = 0;
    let raf = 0;

    const measure = () => {
      const r = el.getBoundingClientRect();
      target = r.height > 0 ? Math.min(Math.max(-r.top / r.height, 0), 1) : 0;
    };
    const step = () => {
      current += (target - current) * 0.1;
      if (Math.abs(target - current) < 0.0005) current = target;
      el.style.setProperty("--hp", current.toFixed(4));
      raf = current === target ? 0 : requestAnimationFrame(step);
    };
    const onChange = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(step);
    };

    onChange();
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <span ref={ref} aria-hidden className="hidden" />;
}
