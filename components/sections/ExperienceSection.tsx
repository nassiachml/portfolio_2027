import Link from "next/link";
import HeadingReveal from "@/components/ui/HeadingReveal";
import Reveal from "@/components/ui/Reveal";
import { earlierExperiences, experiences } from "@/data/experiences";
import { projects } from "@/data/projects";

export default function ExperienceSection() {
  return (
    <section id="experiences" className="section">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <HeadingReveal className="lg:text-[2.75rem] xl:text-[3.25rem]">Expériences</HeadingReveal>
            <p className="mt-6 max-w-sm text-lg text-mist">Des stages en développement web, et le rythme du plateau, où tout se règle en direct.</p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ol>
            {experiences.map(({ organisation, role, period, place, missions, environment, projects: slugs }) => (
              <li key={organisation} className="border-t border-line py-10 first:border-t-0 first:pt-0 md:py-14 md:first:pt-0">
                <Reveal>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                    <h3 className="text-2xl md:text-4xl">{organisation}</h3>
                    <p className="text-mist">{[period, place].filter(Boolean).join(", ")}</p>
                  </div>
                  <p className="mt-2 text-lg text-ice">{role}</p>
                  <ul className="mt-6 max-w-2xl space-y-2.5 text-mist">
                    {missions.map((mission) => (
                      <li key={mission} className="relative pl-6 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-3 before:bg-abyss">
                        {mission}
                      </li>
                    ))}
                  </ul>
                  {environment && (
                    <p className="mt-6 max-w-2xl">
                      <span className="text-mist">Environnement : </span>
                      {environment.join(", ")}
                    </p>
                  )}
                  {slugs && (
                    <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
                      {projects
                        .filter(({ slug }) => slugs.includes(slug))
                        .map(({ slug, title }) => (
                          <li key={slug}>
                            <Link className="link" href={`/projets/${slug}/`}>{title}</Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="border-t border-line pt-10">
            <h3 className="text-xl">Premières expériences</h3>
            <ul className="mt-6 grid gap-8 sm:grid-cols-2">
              {earlierExperiences.map(({ organisation, role, period, place, missions }) => (
                <li key={organisation}>
                  <p className="font-medium">{organisation}</p>
                  <p className="text-mist">{role}</p>
                  <p className="text-mist">{[period, place].filter(Boolean).join(", ")}</p>
                  <p className="mt-2 text-mist">{missions.join(" ")}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
