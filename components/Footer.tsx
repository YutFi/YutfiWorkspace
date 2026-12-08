import { ExternalLink } from "lucide-react";
import { site } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 text-white/70">
      <span className="scan-line" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm sm:flex-row">
        <p>Copyright © 2026 {site.name}</p>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-sky-accent"
        >
          <ExternalLink className="h-4 w-4" aria-hidden /> GitHub
        </a>
      </div>
    </footer>
  );
}
