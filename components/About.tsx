import { Workflow, ChartNoAxesCombined, MonitorPlay } from "lucide-react";
import Reveal from "./Reveal";
import SectionDivider from "./SectionDivider";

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
    <section id="about" className="pb-20 pt-12">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14"><SectionDivider /></div>
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-navy-900">About</h2>
          <div className="title-bar mt-2 h-1 rounded bg-sky-accent" />
        </Reveal>

        <Reveal className="mt-8 max-w-3xl">
          <p className="leading-relaxed text-ink/80">
            YutfiWorkspace is my personal index of project work from an Operations Automation and Analytics
            internship in aerospace. Most of it starts the same way: a manual spreadsheet routine that eats
            time every day. Each project turns one of those routines into a tool, a dashboard or a board that
            does the work in a click, and this page keeps track of what each one does and where its files live.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 120} from={i === 0 ? "left" : i === 2 ? "right" : "bottom"} className="h-full">
              <div className="h-full rounded-xl border border-navy-900/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-accent hover:shadow-lg">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-soft text-navy-800">
                  <p.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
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
