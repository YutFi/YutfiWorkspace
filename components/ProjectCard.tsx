"use client";

import { useState } from "react";
import {
  ChartColumn, Users, Truck, Database, Monitor, Plane, PackageX, Presentation,
  FolderOpen, Copy, Check, type LucideIcon,
} from "lucide-react";
import type { IconName, ResolvedProject } from "@/lib/projects";

const icons: Record<IconName, LucideIcon> = {
  chart: ChartColumn, users: Users, truck: Truck, database: Database,
  monitor: Monitor, plane: Plane, package: PackageX, presentation: Presentation,
};

export default function ProjectCard({ project, index }: { project: ResolvedProject; index: number }) {
  const [copied, setCopied] = useState(false);
  const [hint, setHint] = useState(false);
  const Icon = icons[project.icon];

  async function copyPath() {
    try {
      await navigator.clipboard.writeText(project.fullPath);
    } catch {
      // Clipboard API can be blocked: fall back to a temporary textarea.
      const t = document.createElement("textarea");
      t.value = project.fullPath;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <article
      className="fade-up group flex flex-col rounded-xl border border-navy-900/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-accent hover:shadow-lg"
      style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-soft text-navy-800 transition-colors group-hover:bg-navy-900 group-hover:text-sky-accent">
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

      <h3 className="mt-4 text-lg font-semibold text-navy-900">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{project.description}</p>

      {project.tech.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <li key={t} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{t}</li>
          ))}
        </ul>
      )}

      <p className="mt-4 break-all rounded bg-slate-50 px-2 py-1.5 font-mono text-[11px] text-slate-500" title="Folder path">
        {project.fullPath}
      </p>

      <div className="mt-4 flex gap-2">
        <a
          href={project.openUrl}
          onClick={() => setHint(true)}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
        >
          <FolderOpen className="h-4 w-4" aria-hidden /> Open Project Files
        </a>
        <button
          type="button"
          onClick={copyPath}
          aria-label={`Copy folder path for ${project.title}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-navy-900/15 px-3 text-sm text-navy-800 transition-colors hover:bg-sky-soft"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
          <span className="hidden sm:inline">{copied ? "Copied" : "Copy path"}</span>
        </button>
      </div>

      {(hint || copied) && (
        <p role="status" className="mt-3 text-xs text-slate-500">
          {copied
            ? "Path copied. Paste it into the File Explorer address bar."
            : "Nothing opened? Browsers block direct folder access, so install the one-time Windows helper (see About) or use Copy path."}
        </p>
      )}
    </article>
  );
}
