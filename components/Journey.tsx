import { Route } from "lucide-react";
import type { ResolvedProject } from "@/lib/projects";
import RouteBackdrop from "./RouteBackdrop";
import SectionHeading from "./SectionHeading";
import Timeline from "./Timeline";
import Connections from "./Connections";
import Skills from "./Skills";
import Lessons from "./Lessons";

export default function Journey({ projects }: { projects: ResolvedProject[] }) {
  return (
    <section id="journey" className="relative overflow-hidden py-20">
      <RouteBackdrop />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading index="02" label="Journey" icon={Route} />
        <div className="mt-10 grid gap-14 lg:grid-cols-2">
          <Timeline projects={projects} />
          <Connections projects={projects} />
        </div>
        <div className="mt-16"><Skills projects={projects} /></div>
        <div className="mt-16"><Lessons /></div>
      </div>
    </section>
  );
}
