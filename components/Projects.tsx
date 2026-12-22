import { Plane } from "lucide-react";
import type { ResolvedProject } from "@/lib/projects";
import ProjectsGrid from "./ProjectsGrid";
import RouteBackdrop from "./RouteBackdrop";
import SectionHeading from "./SectionHeading";

export default function Projects({ projects }: { projects: ResolvedProject[] }) {
  return (
    <section id="projects" className="blueprint relative overflow-hidden py-20">
      <RouteBackdrop />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading index="01" label="Projects" icon={Plane}>
          <p className="mt-4 max-w-2xl text-ink/70">
            Completed and ongoing work, each with a short note on what it does and where its files are stored.
          </p>
        </SectionHeading>
        <ProjectsGrid projects={projects} />
      </div>
    </section>
  );
}
