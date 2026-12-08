"use client";

import { useLayoutEffect, useState } from "react";

/**
 * Cockpit-style typing. The full text is rendered on the server (so it is visible without JS);
 * once mounted it restarts and types out, unless the visitor prefers reduced motion.
 */
export default function TypedHeadline({ text }: { text: string }) {
  const [n, setN] = useState(text.length);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    setN(0);
    const start = setTimeout(function tick() {
      i += 1;
      setN(i);
      if (i < text.length) setTimeout(tick, 55 + Math.random() * 50);
    }, 450);
    return () => clearTimeout(start);
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, n)}
        <span className={`type-caret ${n >= text.length ? "type-caret-idle" : ""}`} />
        <span className="invisible">{text.slice(n)}</span>
      </span>
    </>
  );
}
