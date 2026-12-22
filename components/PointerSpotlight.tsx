"use client";

import { useEffect, useRef } from "react";

/**
 * A soft light that follows the pointer across its parent element.
 * It sets --mx / --my on the parent; the `.hero-spot` rule in globals.css draws the light.
 * Skipped entirely when reduced motion is on.
 */
export default function PointerSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el: HTMLElement = host;
    function move(e: PointerEvent) {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    el.addEventListener("pointermove", move, { passive: true });
    return () => el.removeEventListener("pointermove", move);
  }, []);

  return <div ref={ref} aria-hidden className="hero-spot" />;
}
