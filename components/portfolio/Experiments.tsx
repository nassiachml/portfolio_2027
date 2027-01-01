"use client";

import { chemin } from "@/lib/chemin";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/data/projects";
import { useProjectSheet } from "./ProjectSheet";
import { Title } from "./Reveal";

const experiments = projects.filter(({ level }) => level === 3);

/** Liste à parcourir : sur grand écran, l’aperçu suit le projet survolé ou sélectionné au clavier. */
export default function Experiments() {
  const [active, setActive] = useState(experiments[0].id);
  const openSheet = useProjectSheet();
  return (
    <section id="experimentations" className="bande tone-ivoire py-24 md:py-36">
      <div className="shell">
        <Title lines={[{ text: "Outils et" }, { text: "expérimentations", echo: true }]} />
        <p className="mt-8 max-w-[34rem] text-lg">Treize petits projets codés pour apprendre, jouer ou rendre service. Chacun s’essaie en ligne.</p>

        <div className="mt-16 grid gap-x-14 lg:mt-20 lg:grid-cols-12">
          <ul className="border-b border-t-line lg:col-span-6">
            {experiments.map((project) => (
              <li
                key={project.id}
                onMouseEnter={() => setActive(project.id)}
                onFocus={() => setActive(project.id)}
                className="group grid grid-cols-[5.5rem_1fr] items-center gap-x-5 border-t border-t-line py-4 sm:grid-cols-[7rem_1fr_auto] lg:grid-cols-[1fr_auto]"
              >
                <span className="cadre row-span-2 aspect-[4/3] self-start bg-t-line sm:row-span-1 lg:hidden">
                  <Image unoptimized src={chemin(project.capture)} alt="" fill sizes="112px" className="object-cover object-top" />
                </span>
                <div>
                  <h3 className="text-[clamp(1.35rem,2vw,1.85rem)]">
                    <Link href={project.link!} className={`transition-colors duration-300 ${active === project.id ? "lg:text-t-echo" : ""}`}>
                      {project.shortTitle}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-base leading-snug text-t-muted">{project.summary}</p>
                </div>
                <button type="button" onClick={() => openSheet(project.id)} className="col-start-2 min-h-11 justify-self-start text-base underline decoration-kaki underline-offset-4 hover:decoration-current sm:col-start-auto">
                  Fiche<span className="sr-only"> de {project.shortTitle}</span>
                </button>
              </li>
            ))}
          </ul>

          <div aria-hidden className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-32 aspect-[16/10] overflow-hidden rounded-[3px] bg-t-line">
              {experiments.map((project) => (
                <Image
                  key={project.id}
                  unoptimized
                  src={chemin(project.capture)}
                  alt=""
                  fill
                  sizes="46vw"
                  className={`object-cover object-top transition-[opacity,transform] duration-700 ease-lent ${active === project.id ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
