import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { getProjects } from "@/lib/projects";

export default function Home() {
  const projects = getProjects();
  const tools = new Set(projects.flatMap((p) => p.tech));
  const stats = [
    { label: "Projects", value: projects.length },
    { label: "Completed", value: projects.filter((p) => p.status?.startsWith("Completed")).length },
    { label: "Process areas", value: 3 },
    { label: "Tools & technologies", value: tools.size },
  ];

  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero stats={stats} />
        <Projects projects={projects} />
        <About />
      </main>
      <Footer />
    </>
  );
}
