import { Plane } from "lucide-react";
import Reveal from "./Reveal";

/** A line that draws in from both sides toward a small aircraft marker. */
export default function SectionDivider() {
  return (
    <Reveal>
      <div className="flex items-center gap-4" aria-hidden>
        <span className="divider-line" />
        <span className="divider-mark text-sky-accent">
          <Plane className="h-5 w-5 rotate-45" />
        </span>
        <span className="divider-line right" />
      </div>
    </Reveal>
  );
}
