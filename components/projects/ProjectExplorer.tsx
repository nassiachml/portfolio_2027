"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ProjectVisual from "@/components/projects/ProjectVisual";
import { categories, type Category, type Project } from "@/data/projects";

type Filter = Category | "Tous";

/** Rythme asymétrique : 7/5, 5/7, puis trois tiers. */
const rhythm = [7, 5, 5, 7, 4, 4, 4];
const layouts: Record<number, { span: string; height: string; title: string }> = {
  7: { span: "lg:col-span-7", height: "lg:h-[27rem]", title: "text-2xl md:text-4xl" },
  6: { span: "lg:col-span-6", height: "lg:h-[25rem]", title: "text-2xl md:text-3xl" },
  5: { span: "lg:col-span-5", height: "lg:h-[27rem]", title: "text-2xl md:text-3xl" },
  4: { span: "lg:col-span-4", height: "lg:h-[17rem]", title: "text-2xl" },
  12: { span: "lg:col-span-12", height: "lg:h-[32rem]", title: "text-2xl md:text-4xl" },
};

function layoutFor(index: number, total: number) {
  if (total === 1) return layouts[12];
  if (total === 3) return layouts[4];
  const isLastAlone = index === total - 1 && total % 7 === 1;
  return layouts[isLastAlone ? 12 : rhythm[index % rhythm.length]];
}

export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("Tous");
  const visible = filter === "Tous" ? projects : projects.filter(({ category }) => category === filter);

  return (
    <>
      <div role="group" aria-label="Filtrer les projets" className="mt-10 flex flex-wrap gap-2 md:mt-14">
        {(["Tous", ...categories] as Filter[]).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className={`min-h-11 rounded-full border px-5 py-2 transition-colors ${
              filter === option ? "border-snow bg-snow text-ink" : "border-line text-mist hover:border-mist hover:text-snow"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{visible.length} {visible.length > 1 ? "projets affichés" : "projet affiché"}</p>

      <AnimatePresence mode="wait" initial={false}>
        <m.ul
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-14 lg:grid-cols-12 lg:gap-y-20"
        >
          {visible.map((project, index) => {
            const { span, height, title } = layoutFor(index, visible.length);
            return (
              <m.li
                key={project.slug}
                data-reveal
                className={span}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={`/projets/${project.slug}/`} className="group block">
                  <div className={`aspect-[16/10] overflow-hidden rounded-lg bg-surface lg:aspect-auto ${height}`}>
                    <ProjectVisual
                      project={project}
                      index={projects.indexOf(project)}
                      decorative
                      sizes="(min-width: 1024px) 760px, (min-width: 640px) 50vw, 100vw"
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <h3 className={`${title} transition-colors group-hover:text-ice`}>{project.title}</h3>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-1 shrink-0 text-mist transition-[transform,color] duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan"
                    />
                  </div>
                  <p className="mt-2 max-w-xl text-mist">{project.summary}</p>
                  <p className="mt-3 text-[0.9375rem] text-snow/85">{project.technologies.join(", ")}</p>
                </Link>
              </m.li>
            );
          })}
        </m.ul>
      </AnimatePresence>
    </>
  );
}
