import { buildSkills } from "@/lib/skills";
import type { ResolvedProject } from "@/lib/projects";
import Reveal from "./Reveal";

export default function Skills({ projects }: { projects: ResolvedProject[] }) {
  const groups = buildSkills(projects);
  return (
    <div>
      <Reveal>
        <h3 className="text-xl font-semibold text-navy-900">Skills and tools</h3>
        <p className="mt-2 max-w-2xl text-sm text-ink/70">The tools I used, grouped by area, with the projects that used each.</p>
      </Reveal>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {groups.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 100} className="h-full">
            <div className="h-full rounded-xl border border-navy-900/10 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">{g.group}</p>
              <ul className="mt-3 space-y-3">
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <p className="text-sm font-semibold text-navy-900">
                      {s.name} <span className="font-normal text-slate-500">· {s.projects.length}</span>
                    </p>
                    <p className="mt-1 flex flex-wrap gap-1.5">
                      {s.projects.map((p) => (
                        <a
                          key={p.id}
                          href={`#${p.id}`}
                          className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600 transition-colors hover:bg-sky-soft hover:text-navy-800"
                        >
                          {p.name}
                        </a>
                      ))}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
