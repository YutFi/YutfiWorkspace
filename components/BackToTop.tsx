"use client";

import { useEffect, useState } from "react";
import { Plane } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const [flying, setFlying] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function go() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (reduce) return;
    setFlying(true);
    setTimeout(() => setFlying(false), 900);
  }

  return (
    <button
      type="button"
      onClick={go}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={`to-top fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-sky-accent/40 bg-navy-900 text-sky-accent shadow-lg ${
        show ? "is-shown" : ""
      } ${flying ? "is-flying" : ""}`}
    >
      <Plane className="to-top-plane h-5 w-5 -rotate-45" aria-hidden />
    </button>
  );
}
