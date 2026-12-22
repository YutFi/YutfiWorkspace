import type { LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

/** Section heading with a numbered eyebrow, a themed icon and a short accent bar. */
export default function SectionHeading({
  index,
  label,
  icon: Icon,
  children,
}: {
  index: string;
  label: string;
  icon: LucideIcon;
  children?: React.ReactNode;
}) {
  return (
    <Reveal>
      <p className="section-eyebrow">
        <span className="eyebrow-num">{index}</span>
        <Icon className="accent-text h-4 w-4" aria-hidden />
        {label}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">{label}</h2>
      <div className="title-bar accent-bg mt-2 h-1 rounded" />
      {children}
    </Reveal>
  );
}
