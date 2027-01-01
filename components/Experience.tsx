"use client";

import { chemin } from "@/lib/chemin";
import Image from "next/image";
import { experiences } from "@/data/profile";
import { getProject } from "@/data/projects";
import { useProjectSheet } from "./portfolio/ProjectSheet";
import { Reveal, Title } from "./portfolio/Reveal";

const published = experiences.filter((experience) => experience.published);

export default function Experience() {
  const openSheet = useProjectSheet();
  return (
    <section id="experience" className="bande tone-ivoire py-24 md:py-36">
      <div className="shell grid gap-x-10 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Title className="text-[clamp(2.75rem,5vw,5rem)]" lines={[{ text: "Sur le terrain" }]} />
            <figure className="mt-10 max-w-[26rem]">
              <Image
                unoptimized
                src={chemin("/photos/tournage.webp")}
                alt="Nassia Chemlal, casque micro sur la tête, derrière une caméra de plateau."
                width={1200}
                height={800}
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="rounded-[3px]"
              />
              <figcaption className="mt-3 text-base text-t-muted">En captation. Photo : IUT de Troyes MMI, Studio Magik</figcaption>
            </figure>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6">
          {published.map(({ organisation, role, period, place, missions, projectIds }) => (
            <li key={organisation} className="border-t border-t-line py-9 first:border-t-0 first:pt-0">
              <Reveal>
                <h3 className="text-[clamp(1.75rem,2.9vw,2.75rem)]">{organisation}</h3>
                <p className="mt-3 flex flex-wrap justify-between gap-x-6 text-t-muted">
                  <span>
                    {role}
                    {place && `, ${place}`}
                  </span>
                  <span>{period}</span>
                </p>
                <ul className="mt-5 max-w-[40rem] space-y-2">
                  {missions.map((mission) => (
                    <li key={mission}>{mission}</li>
                  ))}
                </ul>
                {projectIds && (
                  <p className="mt-4 flex flex-wrap gap-x-6">
                    {projectIds.map((id) => (
                      <button key={id} type="button" onClick={() => openSheet(id)} className="min-h-11 underline decoration-kaki underline-offset-4 hover:decoration-current">
                        {getProject(id).shortTitle}
                      </button>
                    ))}
                  </p>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
