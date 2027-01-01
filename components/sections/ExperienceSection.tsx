import Link from "next/link";
import Picture from "@/components/ui/Picture";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import { earlierExperiences, experiences } from "@/data/experiences";
import { projects } from "@/data/projects";
import { setPhoto } from "@/data/site";
import { assets } from "@/lib/assets";

/** Décalage du nom : la lecture avance en zigzag. */
const offsets = ["", "lg:pl-[16.66%]", "lg:pl-[8.33%]", "lg:pl-[25%]", ""];

export default function ExperienceSection() {
  return (
    <section id="experiences" data-tone="tone-blanc" className="tone-blanc chapter">
      <div className="shell">
        <Title lines={[{ text: "Des sites livrés," }, { text: "des plateaux dirigés.", echo: true, indent: true }]} />

        <ol className="mt-20 md:mt-32">
          {experiences.map(({ organisation, role, period, place, missions, environment, projects: slugs, photo }, index) => (
            <li key={organisation} className="group border-t border-line py-12 md:py-20">
              <Reveal>
                <div className={offsets[index % offsets.length]}>
                  <h3 className="text-[clamp(2.4rem,6.4vw,6.5rem)] leading-[0.94] tracking-[-0.035em] transition-colors duration-700 group-hover:text-echo">{organisation}</h3>
                </div>
                <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <p className="text-xl font-medium leading-snug">{role}</p>
                    <p className="mt-1 text-muted">{[period, place].filter(Boolean).join(", ")}</p>
                    {photo && assets.about && (
                      <figure className="mt-8 max-w-[22rem]">
                        <Picture image={assets.about} alt={setPhoto.alt} sizes="(min-width: 1024px) 350px, 90vw" className="aspect-[3/2] w-full rounded-[3px] object-cover" />
                        <figcaption className="mt-2 text-sm text-muted">{setPhoto.credit}</figcaption>
                      </figure>
                    )}
                  </div>
                  <div className="lg:col-span-7 lg:col-start-6">
                    <ul className="space-y-3 text-lg leading-snug">
                      {missions.map((mission) => (
                        <li key={mission}>{mission}</li>
                      ))}
                    </ul>
                    {environment && <p className="mt-7 text-muted">{environment.join(", ")}</p>}
                    {slugs && (
                      <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3 font-medium text-foret">
                        {projects.filter(({ slug }) => slugs.includes(slug)).map(({ slug, title }) => (
                          <li key={slug}><Link className="link" href={`/projets/${slug}/`}>{title}</Link></li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10">
          <h3 className="text-xl tracking-[-0.02em] lg:col-span-4">Mes débuts</h3>
          <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {earlierExperiences.map(({ organisation, role, period, place, missions }) => (
              <li key={organisation}>
                <p className="font-medium">{organisation}</p>
                <p className="text-muted">{role}<br />{[period, place].filter(Boolean).join(", ")}</p>
                <p className="mt-2">{missions.join(" ")}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
