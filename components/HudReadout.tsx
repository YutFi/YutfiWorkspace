"use client";

import { useEffect, useState } from "react";

/** Small decorative cockpit-style readout. Values drift slowly; static if motion is reduced. */
export default function HudReadout() {
  const [alt, setAlt] = useState(35000);
  const [hdg, setHdg] = useState(270);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setAlt(35000 + Math.round(Math.sin(Date.now() / 4000) * 120));
      setHdg(270 + Math.round(Math.sin(Date.now() / 6000) * 6));
    }, 1200);
    return () => clearInterval(id);
  }, []);

  return (
    <p
      aria-hidden
      className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-accent/70 tabular-nums"
    >
      <span className="hud-dot mr-2 inline-block h-1.5 w-1.5 rounded-full bg-sky-accent align-middle" />
      ALT {alt.toLocaleString("en-US")} FT <span className="mx-2 text-white/20">|</span> HDG{" "}
      {String(hdg).padStart(3, "0")}°
    </p>
  );
}
