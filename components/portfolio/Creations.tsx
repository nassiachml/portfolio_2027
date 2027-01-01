"use client";

import { categoryLabels, projects, type ProjectCategory } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";
import { useProjectSheet } from "./ProjectSheet";
import { Reveal, Title } from "./Reveal";

const groups: ProjectCategory[] = ["graphisme", "communication", "webtv et loisirs", "audiovisuel"];
/** Colonnes selon le nombre de projets illustrés, pour ne laisser aucune case vide. */
const columns: Record<number, string> = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" };
const creations = projects.filter(({ level }) => level === 4);

export default function Creations() {
  const openSheet = useProjectSheet();
  return (
    <section id="creations" className="bande tone-foret py-24 md:py-36">
      <div className="shell">
        <Title lines={[{ text: "L’image," }, { text: "la marque et le plateau", echo: true, indent: true }]} />
        <div className="mt-20 space-y-20 md:mt-28 md:space-y-28">
          {groups.map((category) => {
            const items = creations.filter((project) => project.category === category);
            const illustrated = items.filter(({ capture }) => capture);
            const written = items.filter(({ capture }) => !capture);
            return (
              <Reveal key={category} className="grid gap-x-10 gap-y-8 border-t border-t-line pt-7 lg:grid-cols-12">
                <h3 className="text-[clamp(1.75rem,2.6vw,2.5rem)] lg:col-span-3">{category === "webtv et loisirs" ? "WebTV" : categoryLabels[category]}</h3>
                <div className="space-y-12 lg:col-span-9">
                  {illustrated.length > 0 && (
                    <ul className={`grid gap-x-8 gap-y-12 ${columns[illustrated.length]}`}>
                      {illustrated.map((project) => (
                        <li key={project.id}>
                          <button
                            type="button"
                            onClick={() => openSheet(project.id)}
                            className={`group block w-full text-left ${illustrated.length === 1 ? "sm:grid sm:grid-cols-2 sm:items-end sm:gap-x-8" : ""}`}
                          >
                            <ProjectVisual project={project} sizes="(min-width: 1024px) 34vw, (min-width: 640px) 46vw, 100vw" className="aspect-[16/10]" />
                            <span className="block">
                              <span className="mt-4 block font-display text-2xl font-medium tracking-[-0.02em]">{project.shortTitle}</span>
                              <span className="mt-2 block text-t-muted">{project.summary}</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {/* Projets racontés par le texte : une ligne éditoriale, sans emplacement d’image. */}
                  {written.length > 0 && (
                    <ul className={illustrated.length > 0 ? "border-t border-t-line" : "-mt-7"}>
                      {written.map((project) => (
                        <li key={project.id} className="border-b border-t-line last:border-b-0">
                          <button type="button" onClick={() => openSheet(project.id)} className="group grid w-full gap-x-8 gap-y-3 py-7 text-left md:grid-cols-2">
                            <span className="font-display text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.05] tracking-[-0.03em] transition-transform duration-700 ease-lent md:group-hover:translate-x-3">
                              {project.shortTitle}
                            </span>
                            <span className="block">
                              <span className="block">{project.summary}</span>
                              <span className="mt-2 block text-t-muted">{project.technologies.join(", ")}</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
