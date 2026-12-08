import type { ResolvedProject } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function Projects({ projects }: { projects: ResolvedProject[] }) {
  return (
    <section id="projects" className="bg-slate-50/70 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-navy-900">Projects</h2>
          <div className="title-bar mt-2 h-1 rounded bg-sky-accent" />
          <p className="mt-4 max-w-2xl text-ink/70">
            Completed and ongoing work, each with a short note on what it does and where its files are stored.
          </p>
        </Reveal>
        <div className="mt-10 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <div key={p.id} id={p.id} className="scroll-mt-24">
              <Reveal delay={(i % 3) * 110}>
                <ProjectCard project={p} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
