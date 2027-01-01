import ProjectExplorer from "@/components/projects/ProjectExplorer";
import Title from "@/components/ui/Title";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projets" data-tone="tone-ivoire" className="tone-ivoire pt-28 md:pt-44">
      <div className="shell pb-12 md:pb-16">
        <Title lines={[{ text: "Mes réalisations," }, { text: "du web au plateau.", echo: true, indent: true }]} />
      </div>
      <ProjectExplorer projects={projects} />
    </section>
  );
}
