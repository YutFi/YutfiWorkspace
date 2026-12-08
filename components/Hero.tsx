import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 text-white"
    >
      {/* subtle engineering grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(#5bb8f5 1px, transparent 1px), linear-gradient(90deg, #5bb8f5 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <p className="fade-up text-sm font-medium uppercase tracking-[0.2em] text-sky-accent">
          YutfiWorkspace
        </p>
        <h1 className="fade-up mt-4 text-4xl font-semibold tracking-tight sm:text-6xl [animation-delay:100ms]">
          My Project Workspace
        </h1>
        <p className="fade-up mt-5 max-w-2xl text-lg text-white/75 [animation-delay:200ms]">
          A collection of my projects, development work and technical explorations.
        </p>
        <a
          href="#projects"
          className="fade-up mt-9 inline-flex items-center gap-2 rounded-md bg-sky-accent px-5 py-3 text-sm font-semibold text-navy-950 transition hover:bg-white [animation-delay:300ms]"
        >
          View projects <ArrowDown className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}
