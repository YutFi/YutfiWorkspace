import { Workflow, ChartNoAxesCombined, MonitorPlay, Radar } from "lucide-react";
import Reveal from "./Reveal";
import RouteBackdrop from "./RouteBackdrop";
import SectionDivider from "./SectionDivider";
import SectionHeading from "./SectionHeading";

const pillars = [
  {
    icon: Workflow,
    title: "Automate",
    text: "VBA macros that replace daily copy-and-paste routines with one-click workflows for planners.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Analyse",
    text: "Power Query and DAX models that turn raw SAP exports into dashboards people can act on.",
  },
  {
    icon: MonitorPlay,
    title: "Display",
    text: "Live boards and reports that put the right numbers in front of the shopfloor and the manager.",
  },
];

export default function About() {
  return (
    <section id="about" className="blueprint relative overflow-hidden pb-20 pt-12">
      <RouteBackdrop />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mb-14"><SectionDivider /></div>
        <SectionHeading index="03" label="About" icon={Radar} />

        <Reveal className="mt-8 max-w-3xl">
          <p className="leading-relaxed text-ink/80">
            YutfiWorkspace is my personal index of project work from an Operations Automation and Analytics
            internship in aerospace. Most of it starts the same way: a manual spreadsheet routine that eats
            time every day. Each project turns one of those routines into a tool, a dashboard or a board that
            does the work in a click, and this page keeps track of what each one does and where its files live.
          </p>
        </Reveal>

        <Reveal className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          <span className="route-line" aria-hidden />
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="waypoint relative flex flex-col items-start md:items-center md:text-center"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="waypoint-node">
                <p.icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy-900">{p.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/75">{p.text}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-14">
          <div className="rounded-xl bg-sky-soft p-6 text-sm leading-relaxed text-ink/80">
            <h3 className="font-semibold text-navy-900">How to open a project&apos;s files</h3>
            <p className="mt-2">
              Browsers block web pages from opening local or network folders. Click <strong>Copy path</strong> on a
              project card, then paste it into the File Explorer address bar (or press Win + R and paste).
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
