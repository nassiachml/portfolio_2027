import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Motif from "@/components/projects/Motif";
import Picture from "@/components/ui/Picture";
import Reveal from "@/components/ui/Reveal";
import { projects, type Project } from "@/data/projects";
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
    <Reveal className="grid gap-5 border-t border-line py-10 lg:grid-cols-12 lg:gap-10 lg:py-16">
      <h2 className="text-3xl md:text-4xl lg:col-span-5">{title}</h2>
      <div className="max-w-2xl text-xl leading-snug lg:col-span-7">{children}</div>
    </Reveal>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">{items.map((item) => <li key={item}>{item}</li>)}</ul>
);

const altFor = (project: Project, name: string) => project.imageAlts?.[name] ?? `Capture du projet ${project.title}`;

export default function ProjectPage({ params }: Props) {
  const index = projects.findIndex(({ slug }) => slug === params.slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const images = projectImages(project.slug);
  const mobile = images.find(({ name }) => name.endsWith("mobile"));
  const [cover, ...gallery] = images.filter((image) => image !== mobile);
  const facts = [
    ["Mon rôle", project.role],
    ["Période", project.period],
    ["Domaine", project.category],
    ["Technologies", project.technologies.join(", ")],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  return (
    <article>
      <header data-tone={project.tone} className={`${project.tone} overflow-hidden`}>
        <div className="shell pt-28 md:pt-32">
          <Link href="/#projets" className="inline-flex min-h-11 items-center gap-2">
            <ArrowLeft size={18} aria-hidden />
            <span className="link">Tous les projets</span>
          </Link>
          <h1 className="mt-8 max-w-[9em] text-[clamp(3rem,10.5vw,11.5rem)] leading-[0.88] tracking-[-0.04em] md:mt-12">
            <span className="line-mask"><span className="line-rise">{project.title}</span></span>
          </h1>
          <div className="mt-12 grid gap-10 md:mt-20 lg:grid-cols-12">
            <p className="text-2xl leading-snug lg:col-span-5">{project.summary}</p>
            <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {facts.map(([term, value]) => (
                <div key={term}>
                  <dt className="text-muted">{term}</dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        {cover ? (
          <div className="mt-16 pl-5 sm:pl-8 md:mt-24 lg:pl-[16.66%]">
            <Picture image={cover} alt={altFor(project, cover.name)} sizes="(min-width: 1024px) 84vw, 95vw" priority className="w-full rounded-tl-[3px]" />
          </div>
        ) : (
          <div className="mt-10 flex justify-end md:-mt-8">
            <Motif category={project.category} variant={index} className="w-[90vw] translate-x-[6%] translate-y-[8%] text-echo md:w-[52vw]" />
          </div>
        )}
      </header>

      <div data-tone="tone-ivoire" className="tone-ivoire pb-24 pt-16 md:pb-36 md:pt-28">
        <div className="shell">
          {project.imageNote && <p className="mb-16 text-muted md:mb-24">{project.imageNote}</p>}
          {project.context && <Block title="Contexte"><p>{project.context}</p></Block>}
          {project.problem && <Block title="Problématique"><p>{project.problem}</p></Block>}
          {project.objectives && <Block title="Objectifs"><List items={project.objectives} /></Block>}
          <Block title="Réalisation"><List items={project.work} /></Block>
          {project.result && <Block title="Résultat"><p>{project.result}</p></Block>}

          {(gallery.length > 0 || mobile) && (
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {gallery.map((image, i) => (
                <Reveal key={image.name} className={i % 2 ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-8"}>
                  <Picture image={image} alt={altFor(project, image.name)} sizes="(min-width: 1024px) 66vw, 100vw" className="w-full rounded-[3px]" />
                </Reveal>
              ))}
              {mobile && (
                <Reveal className={`w-[15rem] ${gallery.length % 2 ? "lg:col-span-3 lg:col-start-10 lg:mt-32" : "lg:col-span-3 lg:row-start-2"}`}>
                  <Picture image={mobile} alt={altFor(project, mobile.name)} sizes="240px" className="w-full rounded-[12px] border-[6px] border-noir" />
                </Reveal>
              )}
            </div>
          )}

          {(project.link || project.github) && (
            <div className="mt-16 flex flex-wrap gap-3">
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
            </div>
          )}
        </div>
      </div>

      <nav aria-label="Projet suivant" data-tone={next.tone} className={next.tone}>
        <Link href={`/projets/${next.slug}/`} className="group block focus-visible:outline-offset-[-10px]">
          <span className="shell flex min-h-[60svh] flex-col justify-between py-16 md:py-20">
            <span className="text-lg text-muted">Projet suivant</span>
            <span className="flex items-end justify-between gap-8">
              <span className="max-w-[9em] font-display text-[clamp(2.6rem,8.5vw,9rem)] font-medium leading-[0.9] tracking-[-0.04em] transition-transform duration-700 ease-out group-hover:translate-x-4">{next.title}</span>
              <ArrowRight aria-hidden strokeWidth={1.25} className="mb-2 h-10 w-10 shrink-0 transition-transform duration-700 ease-out group-hover:translate-x-3 md:h-16 md:w-16" />
            </span>
          </span>
        </Link>
      </nav>
    </article>
  );
}
