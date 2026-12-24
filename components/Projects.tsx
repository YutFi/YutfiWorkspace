import { ExternalLink, FolderOpen, Plane } from "lucide-react";
import type { ResolvedProject } from "@/lib/projects";
import ProjectsGrid from "./ProjectsGrid";
import RouteBackdrop from "./RouteBackdrop";
import SectionHeading from "./SectionHeading";

export default function Projects({ projects, backupUrl }: { projects: ResolvedProject[]; backupUrl?: string }) {
  return (
    <section id="projects" className="blueprint relative overflow-hidden py-20">
      <RouteBackdrop />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading index="01" label="Projects" icon={Plane}>
          <p className="mt-4 max-w-2xl text-ink/70">
            Completed and ongoing work, each with a short note on what it does and where its files are stored.
          </p>
          {backupUrl && (
            <a
              href={backupUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Opens the backup folder with all project files"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-navy-700 hover:shadow-lg"
            >
              <FolderOpen className="h-4 w-4" aria-hidden />
              Open backup folder
              <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden />
            </a>
          )}
        </SectionHeading>
        <ProjectsGrid projects={projects} />
      </div>
    </section>
  );
}
