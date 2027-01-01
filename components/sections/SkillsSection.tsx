import { CodeXml, Database, Languages, Layers, PenTool, Plug, SquareTerminal, Video, type LucideIcon } from "lucide-react";
import HeadingReveal from "@/components/ui/HeadingReveal";
import Reveal from "@/components/ui/Reveal";
import { skillGroups, type SkillIcon } from "@/data/skills";

const icons: Record<SkillIcon, LucideIcon> = {
  code: CodeXml, layers: Layers, database: Database, plug: Plug,
  terminal: SquareTerminal, pen: PenTool, video: Video, languages: Languages,
};

/** Largeurs sur 12 colonnes : trois lignes inégales. */
const spans = ["lg:col-span-5", "lg:col-span-4", "lg:col-span-3", "lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-4", "lg:col-span-3"];

export default function SkillsSection() {
  return (
    <section id="competences" className="section bg-deep">
      <div className="shell">
        <HeadingReveal>Compétences</HeadingReveal>
        <Reveal className="mt-14 md:mt-20">
          <ul className="grid gap-px overflow-hidden bg-line/70 sm:grid-cols-2 lg:grid-cols-12">
            {skillGroups.map(({ title, icon, skills }, index) => {
              const Icon = icons[icon];
              return (
                <li key={title} className={`group bg-deep py-8 transition-colors duration-500 hover:bg-surface sm:px-7 md:py-10 ${spans[index] ?? "lg:col-span-4"}`}>
                  <div className="flex items-center gap-3 text-mist transition-colors duration-500 group-hover:text-cyan">
                    <Icon size={20} strokeWidth={1.75} aria-hidden />
                    <h3 className="font-sans text-base font-medium tracking-normal">{title}</h3>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 font-display text-xl font-medium tracking-tight md:text-[1.375rem]">
                    {skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
