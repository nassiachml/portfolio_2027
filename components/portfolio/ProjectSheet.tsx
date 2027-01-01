"use client";

import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { caseStudyPath } from "@/data/case-studies";
import { projectNotes } from "@/data/project-notes";
import { categoryLabels, getProject, type Project } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";

const SheetContext = createContext<(id: number) => void>(() => {});
export const useProjectSheet = () => useContext(SheetContext);

/** Fiche de projet, ouverte par-dessus la page. <dialog> gère la touche Échap et le focus. */
export function ProjectSheetProvider({ children }: { children: React.ReactNode }) {
  const [project, setProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = useCallback((id: number) => setProject(getProject(id)), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog) return;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [project]);

  const close = () => dialogRef.current?.close();

  return (
    <SheetContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="fiche-titre"
        className="fiche pf tone-blanc"
        onClose={() => setProject(null)}
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        {project && <Sheet project={project} onClose={close} />}
      </dialog>
    </SheetContext.Provider>
  );
}

function Sheet({ project, onClose }: { project: Project; onClose: () => void }) {
  const study = caseStudyPath(project.id);
  const notes = projectNotes[project.id];
  return (
    <div className="pb-16">
      <div className="sticky top-0 z-10 flex justify-end bg-t-bg px-5 py-3 sm:px-10">
        <button type="button" onClick={onClose} className="-mr-2 flex min-h-11 items-center gap-2 px-2">
          Fermer <X size={18} aria-hidden />
        </button>
      </div>
      <div className="px-5 sm:px-10">
        <ProjectVisual project={project} sizes="(min-width: 736px) 656px, 100vw" />
        <h2 id="fiche-titre" className={`${project.capture ? "mt-8" : "mt-4"} text-[clamp(2.25rem,6vw,3.5rem)]`}>
          {project.shortTitle}
        </h2>
        <p className="mt-3 text-t-muted">{categoryLabels[project.category]}</p>
        <p className="mt-6 text-lg">{project.description}</p>
        {project.level === 2 && (
          <p className="mt-5 border-l-2 border-foret pl-4">
            Projet fictif, à parcourir en démonstration : les données, les e-mails et les paiements sont simulés.
          </p>
        )}
        {notes && (
          <p className="mt-5">
            {notes.role}
            {notes.period && <span className="block text-t-muted">{notes.period}</span>}
          </p>
        )}

        <div className="mt-8 flex flex-wrap gap-3 empty:hidden">
          {project.link &&
            (project.link.startsWith("/") ? (
              <Link href={project.link} className="bouton">
                Voir le projet
              </Link>
            ) : (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="bouton">
                Voir le projet <ArrowUpRight size={18} aria-hidden />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            ))}
          {study && (
            <Link href={study} className="bouton bouton-filet">
              Lire l’étude de cas
            </Link>
          )}
        </div>

        {notes ? (
          <>
            {notes.work.map(({ title, items }) => (
              <section key={title} className="mt-8 border-t border-t-line pt-5">
                <h3 className="text-2xl">{title}</h3>
                <ul className="mt-3 space-y-2">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
            <section className="tone-foret mt-10 rounded-[3px] p-6 sm:p-8">
              <h3 className="text-2xl">Ce que j’ai appris</h3>
              <ul className="mt-4 space-y-3">
                {notes.learned.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </>
        ) : (
          <>
            <h3 className="mt-12 text-2xl">Détails du projet</h3>
            <Details details={project.details} />
          </>
        )}

        <h3 className="mt-12 text-2xl">Technologies et outils</h3>
        <p className="mt-4">{project.technologies.join(", ")}</p>
      </div>
    </div>
  );
}

/** Les lignes commençant par « • » sont rattachées à la ligne qui les précède. */
function Details({ details }: { details: string[] }) {
  const groups: { text: string; items: string[] }[] = [];
  details.forEach((line) => {
    const sub = /^\s*•\s*/.test(line) || /^\s{2,}/.test(line);
    const text = line.replace(/^\s*•?\s*/, "");
    if (sub && groups.length) groups[groups.length - 1].items.push(text);
    else groups.push({ text, items: [] });
  });
  return (
    <ul className="mt-4 divide-y divide-t-line border-y border-t-line">
      {groups.map(({ text, items }, index) => (
        <li key={index} className="py-3">
          {text}
          {items.length > 0 && (
            <ul className="mt-2 space-y-1 pl-5 text-t-muted">
              {items.map((item) => (
                <li key={item} className="list-disc marker:text-t-echo">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
