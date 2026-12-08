"use client";

import { useState } from "react";
import {
  ChartColumn, Users, Truck, Database, Monitor, Plane, PackageX, Presentation,
  Copy, Check, CircleCheck, ExternalLink, type LucideIcon,
} from "lucide-react";
import type { IconName, ResolvedProject } from "@/lib/projects";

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

  return (
    <article className="project-card group relative flex h-full flex-col overflow-hidden rounded-xl border border-navy-900/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-sky-accent hover:shadow-xl">
      <span className="card-accent" aria-hidden />

      <div className="flex items-start justify-between gap-3">
        <span className="card-icon flex h-11 w-11 items-center justify-center rounded-lg bg-sky-soft text-navy-800 group-hover:bg-navy-900 group-hover:text-sky-accent">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        {project.status && (
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
              project.status === "Completed" ? "bg-emerald-50 text-emerald-700" : "bg-sky-soft text-navy-700"
            }`}
          >
            {project.status}
          </span>
        )}
      </div>

      <p className="mt-4 text-xs font-medium uppercase tracking-wider text-sky-600">{project.category}</p>
      <h3 className="mt-1 text-lg font-semibold text-navy-900">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/75">{project.description}</p>

      <ul className="hl mt-4 space-y-1.5">
        {project.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-sm text-ink/80">
            <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-accent" aria-hidden />
            {h}
          </li>
        ))}
      </ul>

      <div className="flex-1" />

      {project.tech.length > 0 && (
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
              <CopyPath path={loc.fullPath} label={`Copy ${loc.label.toLowerCase()} path`} />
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

    </article>
  );
}
