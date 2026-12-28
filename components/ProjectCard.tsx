"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  ChartColumn, Users, Truck, Database, Monitor, Plane, PackageX, Presentation,
  Copy, Check, CircleCheck, ExternalLink, Maximize2, X, type LucideIcon,
} from "lucide-react";
import type { IconName, ResolvedProject } from "@/lib/projects";
import StatusBadge from "./StatusBadge";


const icons: Record<IconName, LucideIcon> = {
  chart: ChartColumn, users: Users, truck: Truck, database: Database,
  monitor: Monitor, plane: Plane, package: PackageX, presentation: Presentation,
};

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Clipboard API can be blocked: fall back to a temporary textarea.
    const t = document.createElement("textarea");
    t.value = text;
    document.body.appendChild(t);
    t.select();
    document.execCommand("copy");
    t.remove();
  }
}

const cardButton = "inline-flex items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold transition duration-200 active:scale-[0.98]";
const cardButtonOutline = "border border-navy-900/20 text-navy-800 hover:border-sky-accent hover:bg-sky-soft";

/** On the card: a full-width button that copies one named file's path. */
function CardCopyButton({ path, label }: { path: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await copyText(path);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <button type="button" onClick={copy} title={path} className={`${cardButton} ${cardButtonOutline} mt-2 w-full`}>
      {copied ? <Check className="h-4 w-4 text-sky-accent" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      {copied ? "Copied! Paste in File Explorer" : label}
    </button>
  );
}

/**
 * In the pop-up: the path links to its folder. Browsers block file:// links unless IT allows
 * them for the site, so a click also copies the folder path to paste into File Explorer.
 */
function FolderLink({ path, folder }: { path: string; folder: { path: string; url: string } }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await copyText(folder.path);
    setCopied(true);
    setTimeout(() => setCopied(false), 8000);
  }

  return (
    <>
      <a
        href={folder.url}
        onClick={copy}
        title={`Open folder: ${folder.path}`}
        className="mt-2 block break-all rounded bg-slate-50 px-2 py-1.5 font-mono text-[11px] text-sky-700 underline underline-offset-2 hover:bg-sky-soft"
      >
        {path}
      </a>
      <p aria-live="polite" className="mt-1 text-xs text-slate-500">
        {copied
          ? "Folder path copied. If nothing opened, press Win+E, click the address bar, paste and press Enter."
          : "Click the path to open or copy its folder."}
      </p>
    </>
  );
}

/** On the card: an Open file link (Office files) plus a Copy path fallback. */
function CardFileActions({ path, openUri }: { path: string; openUri?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await copyText(path);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  const base = `${cardButton} flex-1`;
  return (
    <div className="mt-5 flex gap-2">
      {openUri && (
        <a
          href={openUri}
          title="Opens the file in Excel, PowerPoint or Word. If nothing opens, use Copy path."
          className={`${base} bg-navy-900 text-white hover:bg-navy-700`}
        >
          <ExternalLink className="h-4 w-4" aria-hidden />
          Open file
        </a>
      )}
      <button
        type="button"
        onClick={copy}
        title={path}
        className={`${base} ${cardButtonOutline}`}
      >
        {copied ? <Check className="h-4 w-4 text-sky-accent" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
        {copied ? "Copied!" : "Copy path"}
      </button>
    </div>
  );
}

function CopyPath({ path, label = "Copy path" }: { path: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await copyText(path);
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
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const downOnBackdrop = useRef(false);
  const titleId = useId();
  const shownTech = project.tech.slice(0, 3);
  const moreTech = project.tech.length - shownTech.length;

  function openModal() {
    setClosing(false);
    setOpen(true);
  }

  function closeModal() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setOpen(false);
      return;
    }
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 200);
  }

  // Native <dialog> gives focus trapping, Esc handling and an inert page behind it.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.classList.add("modal-open");
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) document.documentElement.classList.remove("modal-open");
    return () => document.documentElement.classList.remove("modal-open");
  }, [open]);

  return (
    <article className="project-card group relative flex h-full flex-col overflow-hidden rounded-xl border border-navy-900/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-sky-accent hover:shadow-xl">
      <span className="card-accent" aria-hidden />

      <div className="flex items-start justify-between gap-3">
        <span className="card-icon flex h-11 w-11 items-center justify-center rounded-lg bg-sky-soft text-navy-800 group-hover:bg-navy-900 group-hover:text-sky-accent">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        {project.status && <StatusBadge status={project.status} />}
      </div>

      {/* Collapsed essentials: fixed heights keep the text lined up; the grid makes every card the same size */}
      <p className="mt-4 truncate text-xs font-medium uppercase tracking-wider text-sky-600">{project.category}</p>
      <h3 className="mt-1 line-clamp-2 min-h-[3.5rem] text-lg font-semibold leading-7 text-navy-900">{project.title}</h3>
      <p className="mt-1 line-clamp-2 min-h-[2.8rem] text-sm leading-[1.4rem] text-ink/75">{project.summary}</p>

      <ul className="mt-4 flex h-6 flex-nowrap gap-1.5 overflow-hidden">
        {shownTech.map((t) => (
          <li key={t} className="tech-tag whitespace-nowrap rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{t}</li>
        ))}
        {moreTech > 0 && (
          <li className="whitespace-nowrap rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500">+{moreTech}</li>
        )}
      </ul>

      <CardFileActions path={project.primaryPath} openUri={project.openUri} />
      {project.resolvedLocations?.map(
        (l) => l.cardButton && <CardCopyButton key={l.label} path={l.fullPath} label={l.cardButton} />,
      )}

      {/* pinned to the bottom, so it lines up across cards with fewer file buttons */}
      <div className="mt-auto pt-2">
        <button
          type="button"
          onClick={openModal}
          aria-haspopup="dialog"
          className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-navy-900/20 px-4 py-2.5 text-sm font-semibold text-navy-800 transition duration-200 hover:border-sky-accent hover:bg-sky-soft active:scale-[0.98]"
        >
          Show details
          <Maximize2 className="h-4 w-4" aria-hidden />
        </button>
      </div>

      {/* Pop-up with all the details */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className={`project-modal ${closing ? "is-closing" : ""}`}
        onCancel={(e) => {
          e.preventDefault();
          closeModal();
        }}
        onClose={() => {
          setOpen(false);
          setClosing(false);
        }}
        onMouseDown={(e) => {
          downOnBackdrop.current = e.target === e.currentTarget;
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget && downOnBackdrop.current) closeModal();
        }}
      >
        <div className="modal-panel bg-white">
          <div className="modal-head flex items-start gap-3 border-b border-navy-900/10 bg-white px-5 py-4 sm:px-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sky-soft text-navy-800">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-wider text-sky-600">{project.category}</p>
              <h3 id={titleId} className="mt-0.5 text-lg font-semibold leading-snug text-navy-900 sm:text-xl">{project.title}</h3>
              {project.status && (
                <div className="mt-2 inline-block">
                  <StatusBadge status={project.status} />
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close details"
              className="-mr-1 shrink-0 rounded-md p-2 text-slate-500 transition-colors hover:bg-sky-soft hover:text-navy-900"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <div className="px-5 pb-6 pt-5 sm:px-6">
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
                  <li key={t} className="tech-tag rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{t}</li>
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
                    {loc.folder ? (
                      <FolderLink path={loc.fullPath} folder={loc.folder} />
                    ) : (
                      <p className="mt-2 break-all rounded bg-slate-50 px-2 py-1.5 font-mono text-[11px] text-slate-500">
                        {loc.fullPath}
                      </p>
                    )}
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
                    // Office links (ms-excel:) hand off to the desktop app, so no empty tab.
                    target={l.url.startsWith("http") ? "_blank" : undefined}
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
      </dialog>
    </article>
  );
}
