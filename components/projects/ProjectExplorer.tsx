"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState, type FocusEvent } from "react";
import ProjectPanel from "@/components/projects/ProjectPanel";
import ProjectPoster from "@/components/projects/ProjectPoster";
import Reveal from "@/components/ui/Reveal";
import { categories, type Category, type Project } from "@/data/projects";

type Filter = Category | "Tous";

/** Placement des affiches sur 12 colonnes, en quinconce. */
const places = [
  "lg:col-span-7",
  "lg:col-span-4 lg:col-start-9 lg:mt-64",
  "lg:col-span-4 lg:col-start-2 lg:-mt-16",
  "lg:col-span-6 lg:col-start-7 lg:mt-32",
  "lg:col-span-7 lg:col-start-3 lg:mt-8",
];

/** Au clavier, ramène à l'écran un panneau épinglé que les suivants recouvrent. */
function revealFocused(event: FocusEvent<HTMLDivElement>) {
  const panel = (event.target as HTMLElement).closest<HTMLElement>("[data-project]");
  if (!panel || !event.target.matches(":focus-visible")) return;
  const list = [...event.currentTarget.children] as HTMLElement[];
  const before = list.slice(0, list.indexOf(panel)).reduce((sum, { offsetHeight }) => sum + offsetHeight, 0);
  const top = event.currentTarget.getBoundingClientRect().top + before;
  if (top < 0 && panel.getBoundingClientRect().top > top + 1) window.scrollBy({ top, behavior: "instant" });
}

export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("Tous");
  const visible = filter === "Tous" ? projects : projects.filter(({ category }) => category === filter);
  const panels = visible.filter(({ category }) => category === "Développement");
  const posters = visible.filter(({ category }) => category !== "Développement");

  return (
    <>
      <div className="shell pb-16 md:pb-24">
        <div role="group" aria-label="Filtrer les projets" className="flex flex-wrap gap-x-7 gap-y-1 text-lg lg:pl-[41.66%]">
          {(["Tous", ...categories] as Filter[]).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className={`min-h-11 border-b-2 transition-colors duration-300 ${filter === option ? "border-title font-medium text-title" : "border-transparent text-muted hover:text-fg"}`}
            >
              {option}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">{visible.length} {visible.length > 1 ? "projets affichés" : "projet affiché"}</p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <m.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          {panels.length > 0 && <div onFocus={revealFocused}>{panels.map((project, index) => <ProjectPanel key={project.slug} project={project} index={index} />)}</div>}
          {posters.length > 0 && (
            <div className={`shell grid gap-x-10 gap-y-20 pb-28 md:pb-44 lg:grid-cols-12 ${panels.length ? "pt-28 md:pt-44" : ""}`}>
              {posters.map((project, index) => (
                <Reveal key={project.slug} className={posters.length > 1 ? places[index % places.length] : "lg:col-span-8 lg:col-start-3"}>
                  <ProjectPoster project={project} index={projects.indexOf(project)} />
                </Reveal>
              ))}
            </div>
          )}
        </m.div>
      </AnimatePresence>
    </>
  );
}
