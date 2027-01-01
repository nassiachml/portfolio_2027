"use client";

import Link from "next/link";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { disciplines, type Discipline, type Project } from "@/data/projects";

type Node = Pick<Project, "slug" | "title" | "disciplines">;
type Focus = { discipline?: Discipline; slug?: string };

/** Réseau interactif : quelles disciplines ont servi dans quels projets. */
export default function PracticeMap({ projects }: { projects: Node[] }) {
  const [pinned, setPinned] = useState<Discipline>("Développement web");
  const [hover, setHover] = useState<Focus | null>(null);
  const focus: Focus = hover ?? { discipline: pinned };

  const isLinked = (project: Node, discipline: Discipline) =>
    project.disciplines.includes(discipline) && (focus.slug ? focus.slug === project.slug : focus.discipline === discipline);
  const disciplineActive = (d: Discipline) => (focus.slug ? projects.some((p) => p.slug === focus.slug && p.disciplines.includes(d)) : focus.discipline === d);
  const projectActive = (p: Node) => (focus.slug ? focus.slug === p.slug : !!focus.discipline && p.disciplines.includes(focus.discipline));

  const links = disciplines.flatMap((discipline, i) =>
    projects.flatMap((project, j) =>
      project.disciplines.includes(discipline)
        ? [{ id: `${discipline}-${project.slug}`, y1: ((i + 0.5) / disciplines.length) * 100, y2: ((j + 0.5) / projects.length) * 100, on: isLinked(project, discipline) }]
        : [],
    ),
  );

  return (
    <Reveal className="mt-20 md:mt-28">
      <h3 className="text-2xl md:text-3xl">Ce que j&apos;ai mis en pratique, et où</h3>
      <p className="mt-3 max-w-xl text-mist">Choisissez une discipline pour voir les projets où elle a servi.</p>

      <div className="mt-10 lg:grid lg:h-[30rem] lg:grid-cols-[auto_1fr_auto]" onMouseLeave={() => setHover(null)}>
        <ul className="flex flex-wrap gap-2 lg:h-full lg:flex-col lg:gap-0">
          {disciplines.map((discipline) => (
            <li key={discipline} className="lg:flex lg:flex-1 lg:items-center">
              <button
                type="button"
                aria-pressed={pinned === discipline}
                onClick={() => {
                  setPinned(discipline);
                  setHover(null);
                }}
                onMouseEnter={() => setHover({ discipline })}
                className={`min-h-11 rounded-full border px-4 py-2 text-left transition-colors duration-300 lg:border-transparent lg:px-0 lg:pr-5 lg:font-display lg:text-xl lg:font-medium lg:tracking-tight ${
                  disciplineActive(discipline) ? "border-cyan text-ice" : "border-line text-mist hover:text-snow"
                }`}
              >
                {discipline}
              </button>
            </li>
          ))}
        </ul>

        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden h-full w-full lg:block">
          {[...links]
            .sort((a, b) => Number(a.on) - Number(b.on))
            .map(({ id, y1, y2, on }) => (
              <path
                key={id}
                d={`M0 ${y1}C45 ${y1} 55 ${y2} 100 ${y2}`}
                fill="none"
                vectorEffect="non-scaling-stroke"
                className="transition-[stroke] duration-300"
                stroke={on ? "#22D3EE" : "#223047"}
                strokeWidth={on ? 1.75 : 1}
              />
            ))}
        </svg>

        <ul className="mt-8 flex flex-col lg:mt-0 lg:h-full">
          {projects.map((project) => (
            <li key={project.slug} className="lg:flex lg:flex-1 lg:items-center">
              <Link
                href={`/projets/${project.slug}/`}
                onMouseEnter={() => setHover({ slug: project.slug })}
                className={`flex min-h-11 items-center transition-colors duration-300 lg:min-h-0 lg:pl-5 ${
                  projectActive(project) ? "text-snow" : "text-mist/85 hover:text-snow"
                }`}
              >
                <span aria-hidden className={`mr-3 h-1.5 w-1.5 rounded-full transition-colors duration-300 ${projectActive(project) ? "bg-cyan" : "bg-line"}`} />
                {project.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
