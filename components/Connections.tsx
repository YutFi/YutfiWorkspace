"use client";

import type { MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { chains } from "@/lib/connections";
import type { ResolvedProject } from "@/lib/projects";
import Reveal from "./Reveal";
import { statusDot } from "./StatusBadge";

/** A tool link in a flow: keeps the #hash in the address bar, then asks ProjectsGrid to scroll to and highlight its card. */
function focusLink(id: string) {
  return {
    href: `#${id}`,
    onClick: (e: MouseEvent<HTMLAnchorElement>) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      history.pushState(null, "", `#${id}`);
      window.dispatchEvent(new CustomEvent<string>("project-focus", { detail: id }));
    },
  };
}

export default function Connections({ projects }: { projects: ResolvedProject[] }) {
  const byId = new Map(projects.map((p) => [p.id, p]));

  return (
    <div>
      <Reveal>
        <h3 className="text-xl font-semibold text-navy-900">How the projects connect</h3>
        <p className="mt-2 max-w-2xl text-sm text-ink/70">
          Each row reads left to right: the data it starts from, the tool I built, and what comes out. Click a tool to
          jump to its card.
        </p>
      </Reveal>

      <div className="mt-6 space-y-4">
        {chains.map((chain, ci) => (
          <Reveal key={chain.title} delay={ci * 90}>
            <div className="rounded-xl border border-navy-900/10 bg-white p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-sky-600">{chain.title}</p>
              <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
                {chain.steps.map((step, i) => {
                  const inner = step.includes?.map((x) => ({ ...x, project: byId.get(x.projectId) }));
                  const project = step.projectId ? byId.get(step.projectId) : undefined;
                  return (
                    <li key={step.label} className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
                      {i > 0 && (
                        <ArrowRight className="flow-arrow mx-auto h-4 w-4 shrink-0 rotate-90 text-sky-accent md:rotate-0" aria-hidden />
                      )}
                      {inner ? (
                        <div className="flex flex-col gap-2 rounded-lg border border-dashed border-navy-900/25 p-2">
                          <span className="px-1 text-sm text-ink/70">{step.label}</span>
                          {inner.map((x) =>
                            x.project ? (
                              <a
                                key={x.projectId}
                                {...focusLink(x.projectId)}
                                className="flex items-center gap-2 rounded-md bg-navy-900 px-3 py-2 text-sm font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:bg-navy-700"
                              >
                                {x.project.status && (
                                  <span className={`h-2 w-2 shrink-0 rounded-full ${statusDot[x.project.status]}`} aria-hidden />
                                )}
                                {x.label}
                              </a>
                            ) : (
                              <span key={x.projectId} className="px-1 text-sm text-ink/70">{x.label}</span>
                            ),
                          )}
                        </div>
                      ) : project ? (
                        <a
                          {...focusLink(project.id)}
                          className="flex items-center gap-2 rounded-lg bg-navy-900 px-3 py-2 text-sm font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:bg-navy-700"
                        >
                          {project.status && (
                            <span className={`h-2 w-2 shrink-0 rounded-full ${statusDot[project.status]}`} aria-hidden />
                          )}
                          {step.label}
                        </a>
                      ) : (
                        <span className="rounded-lg border border-dashed border-navy-900/25 px-3 py-2 text-sm text-ink/70">
                          {step.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
