import PracticeMap from "@/components/sections/PracticeMap";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

export default function SkillsSection() {
  return (
    <section id="competences" data-tone="tone-bordeaux" className="tone-bordeaux chapter">
      <div className="shell">
        <Title lines={[{ text: "Ce que je sais" }, { text: "construire.", echo: true, indent: true }]} />
        <Reveal className="mt-10 lg:pl-[50%]">
          <p className="max-w-md text-xl leading-snug text-muted">Je mène un projet de la conception au déploiement : maquette, code, intégration, tests, mise en ligne.</p>
        </Reveal>

        {/* Au survol d'une ligne, les autres s'effacent. */}
        <ul className="group/list mt-20 md:mt-32">
          {skillGroups.map(({ title, skills }) => (
            <li key={title} className="border-t border-line transition-opacity duration-500 last:border-b lg:group-hover/list:opacity-40 lg:hover:!opacity-100">
              <Reveal className="grid gap-3 py-7 md:py-9 lg:grid-cols-12 lg:gap-10">
                <h3 className="pt-1 font-sans text-base font-normal leading-normal tracking-normal text-muted lg:col-span-3">{title}</h3>
                <ul className="flex flex-wrap font-display text-[clamp(1.5rem,2.9vw,2.9rem)] font-medium leading-[1.14] tracking-[-0.03em] lg:col-span-9">
                  {skills.map((skill, index) => (
                    <li key={skill} className="mr-[0.32em]">
                      {skill}
                      {index < skills.length - 1 && <span aria-hidden className="text-echo">,</span>}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>

        <PracticeMap projects={projects.map(({ slug, title, disciplines }) => ({ slug, title, disciplines }))} />
      </div>
    </section>
  );
}
