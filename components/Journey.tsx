import type { ResolvedProject } from "@/lib/projects";
import Reveal from "./Reveal";
import Timeline from "./Timeline";
import Connections from "./Connections";

export default function Journey({ projects }: { projects: ResolvedProject[] }) {
  return (
    <section id="journey" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-navy-900">Journey</h2>
          <div className="title-bar mt-2 h-1 rounded bg-sky-accent" />
        </Reveal>
        <div className="mt-10 grid gap-14 lg:grid-cols-2">
          <Timeline projects={projects} />
          <Connections projects={projects} />
        </div>
      </div>
    </section>
  );
}
