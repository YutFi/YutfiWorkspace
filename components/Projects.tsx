import { getProjects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = getProjects();
  return (
    <section id="projects" className="bg-slate-50/70 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-3xl font-semibold tracking-tight text-navy-900">Projects</h2>
        <div className="mt-2 h-1 w-12 rounded bg-sky-accent" />
        <p className="mt-4 max-w-2xl text-ink/70">
          Completed and ongoing work, with a link to where each project&apos;s files are stored.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
