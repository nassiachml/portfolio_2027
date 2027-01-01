import { chemin } from "@/lib/chemin";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectVisual from "@/components/portfolio/ProjectVisual";
import { Reveal } from "@/components/portfolio/Reveal";
import Shell from "@/components/portfolio/Shell";
import { caseStudies, caseStudyProject, getCaseStudy } from "@/data/case-studies";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const study = getCaseStudy(params.slug);
  if (!study) return {};
  const { shortTitle, summary } = caseStudyProject(study);
  return { title: shortTitle, description: summary };
}

export default function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();
  const project = caseStudyProject(study);
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <Shell>
      <article>
        <header data-forme="orbits" className="shell pb-14 pt-12 md:pb-20 md:pt-20">
          <h1 className="text-[clamp(2.9rem,9.5vw,9.5rem)] !leading-[0.92] !tracking-[-0.045em]">{project.shortTitle}</h1>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:mt-16 md:grid-cols-12">
            <p className="font-display text-[clamp(1.5rem,2.5vw,2.4rem)] font-medium leading-[1.15] tracking-[-0.02em] text-t-title md:col-span-6">{project.summary}</p>
            <dl className="space-y-4 md:col-span-4 md:col-start-9">
              <Meta label="Mon rôle">{study.role}</Meta>
              {study.period && <Meta label="Période">{study.period}</Meta>}
              <Meta label="Technologies">{project.technologies.join(", ")}</Meta>
              {project.link && (
                <dd>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="bouton mt-3">
                    Voir le site <ArrowUpRight size={18} aria-hidden />
                    <span className="sr-only">(nouvel onglet)</span>
                  </a>
                </dd>
              )}
            </dl>
          </div>
        </header>

        {project.capture && (
          <div className="shell">
            <ProjectVisual project={project} sizes="(min-width: 1536px) 1424px, 100vw" priority className="aspect-[16/10]" />
          </div>
        )}

        <div className={`shell space-y-20 pb-20 md:space-y-28 md:pb-32 ${project.capture ? "pt-20 md:pt-32" : ""}`}>
          <Reveal className={`grid gap-x-10 gap-y-12 md:grid-cols-12 ${project.capture ? "" : "border-t border-t-line pt-10 md:pt-14"}`}>
            <section className="md:col-span-6">
              <h2 className="text-[clamp(1.9rem,3vw,2.9rem)]">Contexte</h2>
              <p className="mt-5 max-w-[38rem] text-lg">{study.context}</p>
            </section>
            <section className="md:col-span-5 md:col-start-8">
              <h2 className="text-[clamp(1.9rem,3vw,2.9rem)]">Objectifs</h2>
              <ul className="mt-5 space-y-3 text-lg">
                {study.objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          <section>
            <h2 className="text-[clamp(2.5rem,6vw,5.5rem)]">{study.id === 9 ? "Ce que nous avons réalisé" : "Ce que j’ai réalisé"}</h2>
            <div className="mt-12 border-b border-t-line">
              {study.work.map(({ title, items }, index) => (
                <Reveal key={title ?? index} className="grid gap-x-10 gap-y-4 border-t border-t-line py-8 md:grid-cols-12">
                  {title && <h3 className="text-2xl !leading-tight md:col-span-4">{title}</h3>}
                  <ul className={`space-y-2.5 ${title ? "md:col-span-7 md:col-start-6" : "text-lg md:col-span-9"}`}>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </section>

          {study.images?.map(({ src, alt }, index) => (
            <Reveal key={src} className={index % 2 ? "md:w-2/3" : "md:ml-auto md:w-5/6"}>
              <Image unoptimized src={chemin(src)} alt={alt} width={1440} height={900} sizes="(min-width: 768px) 80vw, 100vw" className="rounded-[3px]" />
            </Reveal>
          ))}

          {study.result && (
            <section className="tone-foret rounded-[3px] p-7 md:p-14">
              <h2 className="text-2xl">Résultat</h2>
              <p className="mt-6 max-w-[56rem] font-display text-[clamp(1.6rem,3.2vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em]">{study.result}</p>
            </section>
          )}

          {study.learned && (
            <Reveal>
              <section className="grid gap-x-10 gap-y-8 md:grid-cols-12">
                <h2 className="text-[clamp(1.9rem,3vw,2.9rem)] md:col-span-4">Ce que j’ai appris</h2>
                <ul className="divide-y divide-t-line md:col-span-8">
                  {study.learned.map((item) => (
                    <li key={item} className="py-5 font-display text-[clamp(1.35rem,2.1vw,2rem)] font-medium leading-[1.2] tracking-[-0.02em] text-t-title first:pt-0 md:first:pt-1">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}
        </div>
      </article>

      <nav aria-label="Étude suivante" data-forme="horizon" className="bande tone-vin">
        <Link href={`/projets/${next.slug}`} className="shell group block py-20 md:py-28">
          <span className="text-t-muted">Étude suivante</span>
          <span className="mt-4 block font-display text-[clamp(2.5rem,7.5vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.04em] transition-colors duration-500 group-hover:text-t-echo">
            {caseStudyProject(next).shortTitle}
          </span>
        </Link>
      </nav>
    </Shell>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-t-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
