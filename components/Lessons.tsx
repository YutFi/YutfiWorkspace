import { Lightbulb } from "lucide-react";
import { lessons } from "@/lib/lessons";
import Reveal from "./Reveal";

export default function Lessons() {
  return (
    <div>
      <Reveal>
        <h3 className="text-xl font-semibold text-navy-900">Lessons learned</h3>
        <p className="mt-2 max-w-2xl text-sm text-ink/70">Short takeaways that came out of building these projects.</p>
      </Reveal>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {lessons.map((l, i) => (
          <Reveal key={l.title} delay={(i % 4) * 90} className="h-full">
            <div className="h-full rounded-xl border border-navy-900/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-accent hover:shadow-lg">
              <Lightbulb className="h-5 w-5 text-sky-accent" aria-hidden />
              <h4 className="mt-3 text-sm font-semibold text-navy-900">{l.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{l.text}</p>
              <p className="mt-3 text-xs text-slate-500">From: {l.from.join(", ")}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
