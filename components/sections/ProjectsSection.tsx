import ProjectExplorer from "@/components/projects/ProjectExplorer";
import HeadingReveal from "@/components/ui/HeadingReveal";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projets" className="section">
      <div className="shell">
        <HeadingReveal>Projets</HeadingReveal>
        <p className="mt-6 max-w-xl text-lg text-mist">Des sites conçus pour un club, un centre culturel ou un graphiste, des visuels et des événements captés en direct.</p>
        <ProjectExplorer projects={projects} />
      </div>
    </section>
  );
}
