import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectVisual from "@/components/projects/ProjectVisual";
import Picture from "@/components/ui/Picture";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { projectImages } from "@/lib/assets";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find(({ slug }) => slug === params.slug);
  if (!project) return {};
  const url = `${site.url}/projets/${project.slug}/`;
  const image = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.name };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", locale: "fr_FR", siteName: site.name, url, title: project.title, description: project.summary, images: [image] },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary, images: [image] },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-line py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
      <h2 className="text-2xl lg:col-span-4">{title}</h2>
      <div className="max-w-2xl text-lg text-mist lg:col-span-8">{children}</div>
    </Reveal>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="relative pl-7 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-4 before:bg-cyan">{item}</li>
      ))}
    </ul>
  );
}

export default function ProjectPage({ params }: Props) {
  const index = projects.findIndex(({ slug }) => slug === params.slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const gallery = projectImages(project.slug).slice(1);
  const facts = [
    ["Mon rôle", project.role],
    ["Période", project.period],
    ["Domaine", project.category],
    ["Technologies", project.technologies.join(", ")],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  return (
    <article className="shell pb-24 pt-32 md:pt-40">
      <Link href="/#projets" className="inline-flex min-h-11 items-center gap-2 text-mist transition-colors hover:text-ice">
        <ArrowLeft size={18} aria-hidden />
        Tous les projets
      </Link>
      <header className="mt-6">
        <h1 className="max-w-5xl text-[clamp(2.5rem,7vw,6rem)] tracking-[-0.045em]">{project.title}</h1>
        <p className="mt-6 max-w-2xl text-xl text-mist">{project.summary}</p>
      </header>

      <dl className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt className="text-mist">{term}</dt>
            <dd className="mt-1">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 aspect-[16/10] overflow-hidden rounded-lg bg-surface lg:max-h-[44rem] lg:w-full">
        <ProjectVisual project={project} index={index} sizes="(min-width: 1320px) 1224px, 100vw" priority />
      </div>
      {project.imageNote && <p className="mt-3 text-sm text-mist">{project.imageNote}</p>}

      <div className="mt-16 md:mt-24">
        {project.context && <Block title="Contexte"><p>{project.context}</p></Block>}
        {project.problem && <Block title="Problématique"><p>{project.problem}</p></Block>}
        {project.objectives && <Block title="Objectifs"><List items={project.objectives} /></Block>}
        <Block title="Réalisation"><List items={project.work} /></Block>
        {project.result && <Block title="Résultat"><p>{project.result}</p></Block>}
      </div>

      {gallery.length > 0 && (
        <div className={`grid gap-6 ${gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
          {gallery.map((image) => (
            <Reveal key={image.name}>
              <Picture
                image={image}
                alt={project.imageAlts?.[image.name] ?? `Capture du projet ${project.title}`}
                sizes={gallery.length > 1 ? "(min-width: 768px) 50vw, 100vw" : "100vw"}
                className="w-full rounded-lg"
              />
            </Reveal>
          ))}
        </div>
      )}

      {(project.link || project.github || project.linkNote) && (
        <div className="mt-14 flex flex-wrap items-center gap-3">
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="button button-primary [--shift-x:2px] [--shift-y:-2px]">
              Voir le site
              <ArrowUpRight size={18} aria-hidden />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="button button-secondary">
              Code source
              <Github size={18} aria-hidden />
            </a>
          )}
          {project.linkNote && <p className="text-mist">{project.linkNote}</p>}
        </div>
      )}

      <nav aria-label="Projet suivant" className="mt-24 border-t border-line pt-10 md:mt-32">
        <Link href={`/projets/${next.slug}/`} className="group flex items-end justify-between gap-6">
          <span>
            <span className="block text-mist">Projet suivant</span>
            <span className="mt-2 block font-display text-3xl font-semibold tracking-tight transition-colors group-hover:text-ice md:text-5xl">{next.title}</span>
          </span>
          <ArrowRight aria-hidden size={36} className="shrink-0 text-mist transition-[transform,color] duration-300 ease-out group-hover:translate-x-2 group-hover:text-cyan" />
        </Link>
      </nav>
    </article>
  );
}
