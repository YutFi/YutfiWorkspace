import type { ResolvedProject } from "@/lib/projects";
import Reveal from "./Reveal";
import StatusBadge from "./StatusBadge";

export default function Timeline({ projects }: { projects: ResolvedProject[] }) {
  const items = projects
    .filter((p) => p.started)
    .sort((a, b) => a.started!.order - b.started!.order);

  return (
    <div>
      <Reveal>
        <h3 className="text-xl font-semibold text-navy-900">Internship timeline</h3>
        <p className="mt-2 max-w-2xl text-sm text-ink/70">
          When each project started, in order, with where it stands now.
        </p>
      </Reveal>

      <Reveal className="mt-8">
        <ol className="timeline relative ml-3 border-l border-transparent">
          <span className="timeline-line" aria-hidden />
          {items.map((p, i) => (
            <li key={p.id} className="relative pb-8 pl-8 last:pb-0">
              <span className="timeline-dot" style={{ transitionDelay: `${300 + i * 140}ms` }} aria-hidden />
              <div className="timeline-item" style={{ transitionDelay: `${350 + i * 140}ms` }}>
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">Started {p.started!.label}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a href={`#${p.id}`} className="text-base font-semibold text-navy-900 hover:text-navy-700">
                    {p.title}
                  </a>
                  {p.status && <StatusBadge status={p.status} />}
                </div>
                <p className="mt-1 max-w-2xl text-sm text-ink/70">{p.now}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  );
}
