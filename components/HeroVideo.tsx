"use client";

import { useEffect, useState } from "react";
import type { HeroClip } from "@/lib/heroVideos";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const url = (src: string) => (src.startsWith("/") ? `${base}${src}` : src);

/**
 * Muted, looping background video with a navy overlay so the title stays readable.
 * Renders nothing when there are no clips, when motion is reduced, or when Save-Data is on;
 * the hero's gradient then acts as the poster.
 */
export default function HeroVideo({ clips }: { clips: HeroClip[] }) {
  const [enabled, setEnabled] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setEnabled(clips.length > 0 && !reduce && !saveData);
  }, [clips.length]);

  if (!enabled) return null;
  const clip = clips[index % clips.length];

  return (
    <>
      <video
        key={clip.src}
        className="fade-in absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        playsInline
        preload="auto"
        loop={clips.length === 1}
        onEnded={() => setIndex((i) => (i + 1) % clips.length)}
        aria-hidden
      >
        <source src={url(clip.src)} type={clip.type ?? "video/mp4"} />
      </video>
      {/* dark navy overlay keeps the text readable on any footage */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-900/85 to-navy-900/70" />
      <p className="absolute bottom-3 right-5 z-10 max-w-[60%] truncate text-right text-[10px] text-white/50">
        {clip.aircraft}: video by{" "}
        <a href={clip.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
          {clip.credit}
        </a>
        , {clip.license}
      </p>
    </>
  );
}
