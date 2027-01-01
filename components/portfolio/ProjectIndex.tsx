"use client";

import { useState } from "react";
import { categories, categoryLabels, devSubcategories, projects, type DevSubcategory, type ProjectCategory } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";
import { useProjectSheet } from "./ProjectSheet";
import { Title } from "./Reveal";

const levels = { 1: "Étude de cas", 2: "Démonstration", 3: "Expérimentation", 4: "Création" } as const;
const PREVIEW = 10;
/** Les études de cas suivent l’ordre de l’accueil. */
const rank = (id: number) => caseStudies.findIndex((study) => study.id === id);

/** Toutes les réalisations, avec les filtres d’origine du portfolio. */
export default function ProjectIndex() {
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [subcategory, setSubcategory] = useState<DevSubcategory | "all">("all");
  const [expanded, setExpanded] = useState(false);
  const openSheet = useProjectSheet();

  const matching = projects
    .filter((project) => category === "all" || project.category === category)
    .filter((project) => category !== "développement" || subcategory === "all" || project.subcategory === subcategory)
    .sort((a, b) => a.level - b.level || rank(a.id) - rank(b.id));
  const folded = category === "all" && !expanded;
  const visible = folded ? matching.slice(0, PREVIEW) : matching;

  const filter = (active: boolean) =>
    `min-h-11 rounded-[3px] border px-4 transition-colors duration-300 ${active ? "border-vin bg-vin text-ivoire" : "border-t-line hover:border-t-echo"}`;

  return (
    <section id="index" className="bande tone-blanc py-24 md:py-36">
      <div className="shell">
        <Title lines={[{ text: "Toutes les" }, { text: "réalisations", echo: true }]} />

        <div role="group" aria-label="Filtrer par catégorie" className="mt-12 flex flex-wrap gap-2">
          {(["all", ...categories] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => {
                setCategory(item);
                setSubcategory("all");
              }}
              className={filter(category === item)}
            >
              {item === "all" ? "Toutes" : categoryLabels[item]}
            </button>
          ))}
        </div>
        {category === "développement" && (
          <div role="group" aria-label="Filtrer le développement" className="mt-3 flex flex-wrap gap-2">
            {[{ id: "all" as const, label: "Tous" }, ...devSubcategories].map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={subcategory === id} onClick={() => setSubcategory(id)} className={filter(subcategory === id)}>
                {label}
              </button>
            ))}
          </div>
        )}
        <p role="status" className="mt-6 text-t-muted">
          {matching.length} réalisations
        </p>

        <ul className="mt-6 border-b border-t-line">
          {visible.map((project) => (
            <li key={project.id} className="border-t border-t-line">
              <button
                type="button"
                onClick={() => openSheet(project.id)}
                className="group grid w-full gap-x-8 gap-y-1 py-4 text-left sm:grid-cols-[1fr_auto] md:grid-cols-12 md:items-baseline"
              >
                <span className="font-display text-xl font-medium tracking-[-0.02em] text-t-title group-hover:text-t-echo md:col-span-6 md:text-2xl">{project.shortTitle}</span>
                <span className="text-t-muted md:col-span-3">{categoryLabels[project.category]}</span>
                <span className="hidden text-t-muted md:col-span-3 md:block md:text-right">{levels[project.level]}</span>
              </button>
            </li>
          ))}
        </ul>
        {folded && (
          <button type="button" onClick={() => setExpanded(true)} className="bouton mt-10">
            Afficher les {projects.length} réalisations
          </button>
        )}
      </div>
    </section>
  );
}
