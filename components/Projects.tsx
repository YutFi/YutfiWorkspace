import type { ResolvedProject } from "@/lib/projects";
import ProjectsGrid from "./ProjectsGrid";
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
        <ProjectsGrid projects={projects} />
      </div>
    </section>
  );
}
