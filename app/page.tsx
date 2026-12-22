import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ScrollProgress from "@/components/ScrollProgress";
import { HolidayAccentVar } from "@/components/HolidayTheme";
import { getProjects } from "@/lib/projects";

export default function Home() {
  const projects = getProjects();
  const tools = new Set(projects.flatMap((p) => p.tech));
  const completed = projects.filter((p) => p.status?.startsWith("Completed")).length;
  const stats = [
    { label: "Projects", value: projects.length, fraction: 1 },
    { label: "Completed", value: completed, fraction: completed / projects.length },
    { label: "Process areas", value: 3, fraction: 1 },
    { label: "Tools & technologies", value: tools.size, fraction: 1 },
  ];

  return (
    <>
      <HolidayAccentVar />
      <ScrollProgress />
      <Header />
      <main>
        <Hero stats={stats} />
        <Projects projects={projects} />
        <Journey projects={projects} />
        <About />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
