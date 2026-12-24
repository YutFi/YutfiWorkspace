"use client";

import { useEffect, useRef } from "react";

/**
 * Publishes --hp on the parent hero section: 0 while the cover fills the screen,
 * rising to 1 once it has scrolled fully away. The `.hero-bg`, `.hero-depth` and
 * `.hero-cue` rules in globals.css read it. Skipped entirely when reduced motion is on,
 * so the cover stays still.
 */
export default function HeroProgress() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el: HTMLElement = host;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = r.height > 0 ? Math.min(Math.max(-r.top / r.height, 0), 1) : 0;
      el.style.setProperty("--hp", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <span ref={ref} aria-hidden className="hidden" />;
}
