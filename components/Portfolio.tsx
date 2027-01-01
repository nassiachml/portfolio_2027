import CaseStudies from "@/components/portfolio/CaseStudies";
import Creations from "@/components/portfolio/Creations";
import Demos from "@/components/portfolio/Demos";
import Experiments from "@/components/portfolio/Experiments";
import ProjectIndex from "@/components/portfolio/ProjectIndex";

/** Les 38 réalisations en quatre niveaux, puis l’index complet. */
export default function Portfolio() {
  return (
    <div id="portfolio">
      <CaseStudies />
      <Demos />
      <Experiments />
      <Creations />
      <ProjectIndex />
    </div>
  );
}
