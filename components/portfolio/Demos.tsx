"use client";

import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";
import { useProjectSheet } from "./ProjectSheet";
import { Reveal, Title } from "./Reveal";

const demos = projects.filter(({ level }) => level === 2);

export default function Demos() {
  const openSheet = useProjectSheet();
  return (
    <section id="applications" className="bande tone-vin py-24 md:py-36">
      <div className="shell grid gap-x-10 md:grid-cols-2">
        {/* Deux colonnes décalées : le titre occupe la tête de la première. */}
        <div className="space-y-20 md:space-y-28">
          <div>
            <Title className="text-[clamp(2.75rem,6vw,6rem)]" lines={[{ text: "Applications" }, { text: "à essayer", echo: true }]} />
            <p className="mt-8 max-w-[30rem] text-lg text-t-muted">
              Quatre projets fictifs, à parcourir librement. Tout se passe dans le navigateur : les données, les e-mails et les paiements sont simulés.
            </p>
          </div>
          {demos.filter((_, index) => index % 2).map((project) => (
            <Demo key={project.id} project={project} onDetails={openSheet} />
          ))}
        </div>
        <div className="mt-20 space-y-20 md:mt-40 md:space-y-28">
          {demos.filter((_, index) => !(index % 2)).map((project) => (
            <Demo key={project.id} project={project} onDetails={openSheet} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Demo({ project, onDetails }: { project: (typeof demos)[number]; onDetails: (id: number) => void }) {
  return (
    <Reveal>
      <article>
        <Link href={project.link!} aria-hidden tabIndex={-1} className="group block">
          <ProjectVisual project={project} sizes="(min-width: 768px) 46vw, 100vw" className="aspect-[16/10]" />
        </Link>
        <h3 className="mt-6 text-[clamp(2rem,3.4vw,3.25rem)]">{project.shortTitle}</h3>
        <p className="mt-3 max-w-[32rem] text-t-muted">{project.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link href={project.link!} className="bouton">
            Ouvrir la démo<span className="sr-only"> {project.shortTitle}</span>
          </Link>
          <button type="button" onClick={() => onDetails(project.id)} className="lien">
            Voir la fiche<span className="sr-only"> {project.shortTitle}</span>
          </button>
        </div>
      </article>
    </Reveal>
  );
}
