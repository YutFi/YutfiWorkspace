"use client";

import { useEffect, useRef } from "react";

/**
 * Drives the full-page cover's depth. The eased scroll position is written straight into the
 * layers' `transform` and `opacity`: the photo (.hero-bg) and far bokeh drift up slowly, the
 * content (.hero-depth) and near bokeh rise faster, and the scroll cue fades. The hero's box is
 * measured once on load and on resize, never inside the scroll handler, and at most one frame is
 * scheduled at a time. Skipped entirely when reduced motion is on, so the cover stays still.
 */
export default function HeroProgress() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el: HTMLElement = host;
    const bg = el.querySelector<HTMLElement>(".hero-bg");
    const depth = el.querySelector<HTMLElement>(".hero-depth");
    const far = el.querySelector<HTMLElement>(".bokeh-far");
    const near = el.querySelector<HTMLElement>(".bokeh-near");
    const cue = el.querySelector<HTMLElement>(".hero-cue");

    let heroTop = 0;
    let heroHeight = 1;
    let target = 0;
    let current = 0;
    let raf = 0;

    const measure = () => {
      const r = el.getBoundingClientRect();
      heroTop = r.top + window.scrollY;
      heroHeight = r.height > 0 ? r.height : 1;
    };
    const paint = (p: number) => {
      if (bg) bg.style.transform = `translate3d(0, ${p * 22}vh, 0) scale(${1 + p * 0.12})`;
      if (depth) {
        depth.style.opacity = String(Math.max(0, 1 - p * 1.6));
        depth.style.transform = `translate3d(0, ${-p * 14}vh, 0) scale(${1 - p * 0.06})`;
      }
      if (far) far.style.transform = `translate3d(0, ${-p * 18}vh, 0)`;
      if (near) near.style.transform = `translate3d(0, ${-p * 45}vh, 0)`;
      if (cue) cue.style.opacity = String(Math.max(0, 1 - p * 5));
    };
    const step = () => {
      current += (target - current) * 0.1;
      if (Math.abs(target - current) < 0.0005) current = target;
      paint(current);
      raf = current === target ? 0 : requestAnimationFrame(step);
    };
    const onScroll = () => {
      target = Math.min(Math.max((window.scrollY - heroTop) / heroHeight, 0), 1);
      if (!raf) raf = requestAnimationFrame(step);
    };
    const onLayoutChange = () => {
      measure();
      onScroll();
    };

    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onLayoutChange);
    window.addEventListener("load", onLayoutChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onLayoutChange);
      window.removeEventListener("load", onLayoutChange);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <span ref={ref} aria-hidden className="hidden" />;
}
