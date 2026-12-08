import { ArrowDown, Plane } from "lucide-react";
import CountUp from "./CountUp";

export default function Hero({ stats }: { stats: { label: string; value: number }[] }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 text-white"
    >
      {/* drifting engineering grid */}
      <div
        aria-hidden
        className="grid-drift absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(#5bb8f5 1px, transparent 1px), linear-gradient(90deg, #5bb8f5 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* floating glow orbs */}
      <div aria-hidden className="orb-a absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-accent/20 blur-3xl" />
      <div aria-hidden className="orb-b absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-navy-700/60 blur-3xl" />

      {/* animated flight path */}
      <div aria-hidden className="absolute right-6 top-16 hidden h-[300px] w-[600px] lg:block">
        <svg viewBox="0 0 600 300" className="h-full w-full">
          <path
            d="M 0 260 C 150 40, 380 300, 600 30"
            fill="none"
            stroke="#5bb8f5"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            className="flight-path"
          />
        </svg>
        <div className="plane absolute left-0 top-0 text-sky-accent">
          <Plane className="h-6 w-6" />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <p className="fade-up text-sm font-medium uppercase tracking-[0.2em] text-sky-accent">YutfiWorkspace</p>
        <h1 className="fade-up mt-4 text-4xl font-semibold tracking-tight sm:text-6xl [animation-delay:100ms]">
          <span className="text-shimmer">My Project Workspace</span>
        </h1>
        <p className="fade-up mt-5 max-w-2xl text-lg text-white/75 [animation-delay:200ms]">
          A collection of my projects, development work and technical explorations.
        </p>

        <dl className="fade-up mt-10 flex flex-wrap gap-x-10 gap-y-5 [animation-delay:300ms]">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="text-3xl font-semibold text-white tabular-nums">
                <CountUp value={s.value} />
              </dd>
              <dt className="mt-1 text-xs uppercase tracking-wider text-white/60">{s.label}</dt>
            </div>
          ))}
        </dl>

        <a
          href="#projects"
          className="fade-up mt-10 inline-flex items-center gap-2 rounded-md bg-sky-accent px-5 py-3 text-sm font-semibold text-navy-950 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg [animation-delay:400ms]"
        >
          View projects <ArrowDown className="bob h-4 w-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}
