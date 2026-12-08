"use client";

import { useId, useState } from "react";
import {
  ChartColumn, Users, Truck, Database, Monitor, Plane, PackageX, Presentation,
  Copy, Check, CircleCheck, ExternalLink, ChevronDown, type LucideIcon,
} from "lucide-react";
import type { IconName, ResolvedProject } from "@/lib/projects";
import StatusBadge from "./StatusBadge";


const icons: Record<IconName, LucideIcon> = {
  chart: ChartColumn, users: Users, truck: Truck, database: Database,
  monitor: Monitor, plane: Plane, package: PackageX, presentation: Presentation,
};

function CopyPath({ path, label = "Copy path" }: { path: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(path);
    } catch {
      // Clipboard API can be blocked: fall back to a temporary textarea.
      const t = document.createElement("textarea");
      t.value = path;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition duration-200 hover:bg-navy-700 active:scale-[0.98]"
      >
        {copied ? (
          <Check key="c" className="pop h-4 w-4 text-sky-accent" aria-hidden />
        ) : (
          <Copy key="n" className="h-4 w-4" aria-hidden />
        )}
        {copied ? "Copied!" : label}
      </button>
      <p role="status" className="mt-2 min-h-4 text-xs text-slate-500">
        {copied && "Paste it into the File Explorer address bar to open."}
      </p>
    </>
  );
}

export default function ProjectCard({ project }: { project: ResolvedProject }) {
  const Icon = icons[project.icon];
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const shownTech = project.tech.slice(0, 3);
  const moreTech = project.tech.length - shownTech.length;

  return (
    <article className="project-card group relative flex flex-col overflow-hidden rounded-xl border border-navy-900/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-sky-accent hover:shadow-xl">
      <span className="card-accent" aria-hidden />

      <div className="flex items-start justify-between gap-3">
        <span className="card-icon flex h-11 w-11 items-center justify-center rounded-lg bg-sky-soft text-navy-800 group-hover:bg-navy-900 group-hover:text-sky-accent">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        {project.status && <StatusBadge status={project.status} />}
      </div>

      {/* Collapsed essentials: fixed heights keep every card the same size */}
      <p className="mt-4 truncate text-xs font-medium uppercase tracking-wider text-sky-600">{project.category}</p>
      <h3 className="mt-1 line-clamp-2 min-h-[3.5rem] text-lg font-semibold leading-7 text-navy-900">{project.title}</h3>
      <p className="mt-1 line-clamp-2 min-h-[2.8rem] text-sm leading-[1.4rem] text-ink/75">{project.summary}</p>

      <ul className="mt-4 flex h-6 flex-nowrap gap-1.5 overflow-hidden">
        {shownTech.map((t) => (
          <li key={t} className="whitespace-nowrap rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{t}</li>
        ))}
        {moreTech > 0 && (
          <li className="whitespace-nowrap rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500">+{moreTech}</li>
        )}
      </ul>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md border border-navy-900/20 px-4 py-2.5 text-sm font-semibold text-navy-800 transition duration-200 hover:border-sky-accent hover:bg-sky-soft active:scale-[0.98]"
      >
        {open ? "Hide details" : "Show details"}
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      {/* Expandable details: animates height with grid rows */}
      <div
        id={panelId}
        role="region"
        aria-label={`${project.title} details`}
        inert={!open}
        className={`details-panel grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pt-5">
            {project.before && project.now && (
              <dl className="mb-4 space-y-2 rounded-lg bg-sky-soft/70 p-3 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Before</dt>
                  <dd className="text-ink/80">{project.before}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-sky-700">Now</dt>
                  <dd className="font-medium text-navy-900">{project.now}</dd>
                </div>
              </dl>
            )}
            <p className="text-sm leading-relaxed text-ink/75">{project.description}</p>

            <ul className="hl mt-4 space-y-1.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-ink/80">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-accent" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>

            {project.tech.length > 3 && (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <li key={t} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{t}</li>
                ))}
              </ul>
            )}

            {project.resolvedLocations ? (
              <div className="mt-4 space-y-4">
                {project.resolvedLocations.map((loc) => (
                  <div key={loc.label} className="rounded-lg border border-navy-900/10 p-3">
                    <p className="text-sm font-semibold text-navy-900">{loc.label}</p>
                    {loc.file && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        File name: <span className="font-mono text-slate-700">{loc.file}</span>
                      </p>
                    )}
                    <p className="mt-2 break-all rounded bg-slate-50 px-2 py-1.5 font-mono text-[11px] text-slate-500">
                      {loc.fullPath}
                    </p>
                    <CopyPath path={loc.fullPath} label="Copy path" />
                  </div>
                ))}
              </div>
            ) : (
              <>
                <p className="mt-4 break-all rounded bg-slate-50 px-2 py-1.5 font-mono text-[11px] text-slate-500" title="File path">
                  {project.fullPath}
                </p>
                <CopyPath path={project.fullPath} />
              </>
            )}

            {project.links && project.links.length > 0 && (
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                {project.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-navy-900/20 px-3 py-2.5 text-sm font-semibold text-navy-800 transition duration-200 hover:border-sky-accent hover:bg-sky-soft active:scale-[0.98]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden /> {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
