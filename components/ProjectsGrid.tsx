"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { ResolvedProject } from "@/lib/projects";
import { canonicalTool } from "@/lib/skills";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

// Glow around a card that fades out over about three seconds.
const PROJECT_FLASH: Keyframe[] = [
  { boxShadow: "0 0 0 0 rgba(91,184,245,0)" },
  { boxShadow: "0 0 0 4px rgba(91,184,245,0.6), 0 0 32px 8px rgba(91,184,245,0.55)", offset: 0.15 },
  { boxShadow: "0 0 0 4px rgba(91,184,245,0.3), 0 0 20px 4px rgba(91,184,245,0.25)", offset: 0.5 },
  { boxShadow: "0 0 0 0 rgba(91,184,245,0)" },
];

export default function ProjectsGrid({ projects }: { projects: ResolvedProject[] }) {
  const [query, setQuery] = useState("");
  const [tool, setTool] = useState<string | null>(null);

  // Tools used by two or more projects become filter chips.
  const chips = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) for (const t of new Set(p.tech.map(canonicalTool))) counts.set(t, (counts.get(t) ?? 0) + 1);
    return [...counts.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).map(([t]) => t);
  }, [projects]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (tool && !p.tech.map(canonicalTool).includes(tool)) return false;
      if (!q) return true;
      const hay = [p.title, p.category, p.summary, p.description, p.status ?? "", ...p.tech, ...p.highlights].join(" ").toLowerCase();
      return q.split(/\s+/).every((w) => hay.includes(w));
    });
  }, [projects, query, tool]);

  const filtering = query.trim() !== "" || tool !== null;
  const clear = () => {
    setQuery("");
    setTool(null);
  };

  // A link such as a skill chip or a flow step may point at a card that is filtered out: reset filters first,
  // then scroll to the card and highlight it.
  useEffect(() => {
    function focusCard(id: string) {
      clear();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        if (reduce) {
          // No motion: hold a plain outline for a few seconds instead of the glow.
          el.classList.add("project-flash-static");
          setTimeout(() => el.classList.remove("project-flash-static"), 3000);
          return;
        }
        // Start the glow once the scroll has settled, so it does not fade out while the card is still off screen.
        let started = false;
        const glow = () => {
          if (started) return;
          started = true;
          window.removeEventListener("scrollend", glow);
          el.getAnimations().forEach((a) => a.cancel());
          el.animate(PROJECT_FLASH, { duration: 3200, easing: "ease-out" });
        };
        window.addEventListener("scrollend", glow);
        setTimeout(glow, 1200);
      }, 60);
    }

    function onHash() {
      const id = window.location.hash.slice(1);
      if (id && projects.some((p) => p.id === id)) focusCard(id);
    }
    function onFocus(e: Event) {
      const id = (e as CustomEvent<string>).detail;
      if (projects.some((p) => p.id === id)) focusCard(id);
    }
    window.addEventListener("hashchange", onHash);
    window.addEventListener("project-focus", onFocus);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("project-focus", onFocus);
    };
  }, [projects]);

  // A soft light follows the pointer across the hovered project card (sets --mx / --my on that card).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function move(e: PointerEvent) {
      if (!(e.target instanceof Element)) return;
      const card = e.target.closest<HTMLElement>(".project-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <label htmlFor="project-search" className="sr-only">Search projects</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, tool or status"
            className="search-input w-full rounded-md border border-navy-900/15 bg-white py-2.5 pl-9 pr-9 text-sm text-ink placeholder:text-slate-500 focus:border-sky-accent focus:outline-none focus:ring-2 focus:ring-sky-accent/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-navy-900"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>

        <div role="group" aria-label="Filter by tool" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={tool === null} onClick={() => setTool(null)} className="filter-chip">
            All
          </button>
          {chips.map((c) => (
            <button key={c} type="button" aria-pressed={tool === c} onClick={() => setTool(tool === c ? null : c)} className="filter-chip">
              {c}
            </button>
          ))}
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-4 text-sm text-slate-600">
        {filtering ? `Showing ${visible.length} of ${projects.length} projects` : `${projects.length} projects`}
        {filtering && (
          <button type="button" onClick={clear} className="ml-3 font-medium text-navy-800 underline-offset-2 hover:underline">
            Clear filters
          </button>
        )}
      </p>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-navy-900/20 bg-white p-10 text-center text-sm text-ink/70">
          No project matches that search. <button type="button" onClick={clear} className="font-semibold text-navy-800 underline">Show all projects</button>
        </div>
      ) : (
        <div className="mt-6 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <div key={p.id} id={p.id} className="scroll-mt-24 rounded-xl">
              <Reveal delay={(i % 3) * 110} className="h-full">
                <ProjectCard project={p} />
              </Reveal>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
