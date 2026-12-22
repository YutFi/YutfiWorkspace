"use client";

import { useEffect, useRef } from "react";
import { Plane } from "lucide-react";

/** Thin bar at the top of the page showing scroll progress, with a plane riding it. Also publishes --sy for parallax layers. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
      if (planeRef.current) planeRef.current.style.transform = `translate3d(${p * (window.innerWidth - 16)}px, 0, 0)`;
      if (!reduce) document.documentElement.style.setProperty("--sy", String(Math.min(window.scrollY, 900)));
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

  return (
    <>
      <div ref={ref} className="scroll-progress" aria-hidden />
      <span ref={planeRef} className="scroll-plane" aria-hidden>
        <Plane className="h-4 w-4 rotate-45" />
      </span>
    </>
  );
}
