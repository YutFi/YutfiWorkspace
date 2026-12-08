import { Compass } from "lucide-react";
import { site } from "@/lib/config";

const links = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#about", label: "About" },
];

export default function Header() {
  return (
    <header className="fade-down sticky top-0 z-30 border-b border-white/10 bg-navy-900/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-5">
        <a href="#home" className="flex items-center gap-2 text-base font-semibold tracking-tight sm:text-lg">
          <Compass className="h-5 w-5 text-sky-accent" aria-hidden />
          {site.name}
        </a>
        <nav aria-label="Main" className="flex gap-1 text-sm sm:gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-md px-2 py-2 text-white/80 sm:px-3 transition-colors hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
