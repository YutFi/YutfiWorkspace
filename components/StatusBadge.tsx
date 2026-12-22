import type { ProjectStatus } from "@/lib/projects";

const style: Record<ProjectStatus, string> = {
  Ongoing: "bg-sky-soft text-navy-700",
  Completed: "bg-emerald-50 text-emerald-700",
  "Completed but open for issue": "bg-teal-50 text-teal-700",
  "Still in review": "bg-amber-50 text-amber-700",
  "Needs review": "bg-orange-50 text-orange-700",
};

export const statusDot: Record<ProjectStatus, string> = {
  Ongoing: "bg-sky-accent",
  Completed: "bg-emerald-500",
  "Completed but open for issue": "bg-teal-500",
  "Still in review": "bg-amber-500",
  "Needs review": "bg-orange-500",
};

// Statuses that mean the work is not finished yet. These badges glow to draw attention.
const unfinished: Record<ProjectStatus, boolean> = {
  Ongoing: true,
  Completed: false,
  "Completed but open for issue": false,
  "Still in review": true,
  "Needs review": true,
};

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  const glow = unfinished[status] ? " status-glow" : "";
  return (
    <span className={`rounded-full px-2.5 py-1 text-right text-xs font-medium leading-tight ${style[status]}${glow}`}>
      {unfinished[status] && <span className={`status-live ${statusDot[status]}`} aria-hidden />}
      {status}
    </span>
  );
}
