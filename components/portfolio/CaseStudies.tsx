import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { caseStudies, caseStudyProject, type CaseStudy } from "@/data/case-studies";
import ProjectVisual from "./ProjectVisual";
import { Reveal, Title } from "./Reveal";

/** Place de l’image et du texte, sur douze colonnes, pour les quatre études mises en avant. */
const layouts = [
  { image: "md:col-span-8", text: "md:col-span-4 md:self-end", ratio: "aspect-[16/10]", sizes: "(min-width: 768px) 65vw, 100vw" },
  { image: "md:order-2 md:col-span-7 md:col-start-6", text: "md:col-span-4 md:self-center", ratio: "aspect-[16/10]", sizes: "(min-width: 768px) 58vw, 100vw" },
  { image: "md:col-span-6 md:col-start-2", text: "md:col-span-4 md:col-start-8 md:self-start md:pt-6", ratio: "aspect-[16/10]", sizes: "(min-width: 768px) 50vw, 100vw" },
  { image: "md:order-2 md:col-span-8 md:col-start-5", text: "md:col-span-4 md:self-end", ratio: "aspect-[16/10]", sizes: "(min-width: 768px) 65vw, 100vw" },
];

export default function CaseStudies() {
  const featured = caseStudies.slice(0, layouts.length);
  const others = caseStudies.slice(layouts.length);
  return (
    <section id="etudes-de-cas" className="bande tone-blanc py-24 md:py-36">
      <div className="shell">
        <Title lines={[{ text: "Des sites web," }, { text: "projet par projet", echo: true, indent: true }]} />

        <div className="mt-20 space-y-24 md:mt-28 md:space-y-40">
          {featured.map((study, index) => (
            <Featured key={study.id} study={study} layout={layouts[index]} />
          ))}
        </div>

        <ul className="mt-24 border-b border-t-line md:mt-40">
          {others.map((study) => {
            const project = caseStudyProject(study);
            return (
              <li key={study.id} className="border-t border-t-line">
                <Link href={`/projets/${study.slug}`} className="group grid gap-x-10 gap-y-2 py-7 md:grid-cols-12 md:items-baseline">
                  <h3 className="text-[clamp(1.75rem,3.2vw,3rem)] transition-transform duration-700 ease-lent md:col-span-5 md:group-hover:translate-x-3">{project.shortTitle}</h3>
                  <p className="md:col-span-5">{project.summary}</p>
                  <p className="text-t-muted md:col-span-2 md:text-right">Lire l’étude</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Featured({ study, layout }: { study: CaseStudy; layout: (typeof layouts)[number] }) {
  const project = caseStudyProject(study);
  return (
    <Reveal>
      <Link href={`/projets/${study.slug}`} className="group grid gap-x-10 gap-y-7 md:grid-cols-12">
        <div className={layout.image}>
          <ProjectVisual project={project} sizes={layout.sizes} className={layout.ratio} />
        </div>
        <div className={layout.text}>
          <h3 className="text-[clamp(2.25rem,4.4vw,4.25rem)]">{project.shortTitle}</h3>
          <p className="mt-5 max-w-[30rem] text-lg">{project.summary}</p>
          <p className="mt-4 text-t-muted">{project.technologies.slice(0, 4).join(", ")}</p>
          <p className="mt-7 inline-flex items-center gap-3 font-medium text-t-title">
            <span className="lien">Lire l’étude de cas</span>
            <ArrowRight size={18} aria-hidden className="transition-transform duration-500 ease-lent group-hover:translate-x-1.5" />
          </p>
        </div>
      </Link>
    </Reveal>
  );
}
