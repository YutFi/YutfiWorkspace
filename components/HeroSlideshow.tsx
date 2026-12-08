"use client";

import { useEffect, useState } from "react";
import type { HeroImage } from "@/lib/heroImages";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const url = (src: string) => (src.startsWith("/") ? `${base}${src}` : src);
const INTERVAL = 7000;

/**
 * Background slideshow: slow cross-fade with a gentle zoom (Ken Burns), looping forever,
 * under a dark navy overlay so the title stays readable.
 * Reduced motion: the first image is shown still. No images: nothing is rendered.
 */
export default function HeroSlideshow({ images }: { images: HeroImage[] }) {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setIndex((i) => {
        setPrev(i);
        return (i + 1) % images.length;
      });
    }, INTERVAL);
    return () => clearInterval(id);
  }, [images.length]);

  if (images.length === 0) return null;
  const current = images[index];

  return (
    <>
      <div aria-hidden className="absolute inset-0">
        {images.map((img, i) => (
          <div
            key={img.src}
            className={`slide ${i === index ? "slide-on" : ""} ${i === prev ? "slide-leave" : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={url(img.src)}
              alt=""
              className="h-full w-full object-cover"
              style={{ objectPosition: img.position ?? "center" }}
              decoding="async"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>
      {/* dark navy overlay keeps the text readable on any photo */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-900/72 to-navy-900/45" />
      <p className="absolute bottom-3 right-5 z-10 max-w-[60%] truncate text-right text-[10px] text-white/55">
        {current.aircraft}: image ©{" "}
        {current.sourceUrl ? (
          <a href={current.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
            {current.credit}
          </a>
        ) : (
          current.credit
        )}
      </p>
    </>
  );
}
