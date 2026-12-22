import { Compass } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/lib/config";

const links = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#about", label: "About" },
];

export default function Header() {
  return (
    <header className="site-header fade-down sticky top-0 z-30 border-b border-white/10 bg-navy-900/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-5">
        <a href="#home" className="group flex items-center gap-1.5 text-[15px] font-semibold tracking-tight sm:gap-2 sm:text-lg">
          <Compass className="h-5 w-5 text-sky-accent transition-transform duration-700 ease-out motion-safe:group-hover:rotate-[360deg]" aria-hidden />
          {site.name}
        </a>
        <div className="flex items-center">
        <nav aria-label="Main" className="flex gap-1 text-sm sm:gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`nav-link rounded-md px-1.5 py-2 text-white/80 sm:px-3 transition-colors hover:bg-white/10 hover:text-white ${l.href === "#home" ? "hidden sm:block" : ""}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
