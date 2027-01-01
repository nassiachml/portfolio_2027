import Link from "next/link";
import Motif from "@/components/projects/Motif";
import Picture from "@/components/ui/Picture";
import type { Project } from "@/data/projects";
import { projectImages } from "@/lib/assets";

/** Affiche : pour les projets graphiques, audiovisuels et de communication. */
export default function ProjectPoster({ project, index, className = "" }: { project: Project; index: number; className?: string }) {
  const [cover] = projectImages(project.slug);
  return (
    <article data-project={project.slug} className={className}>
      <Link href={`/projets/${project.slug}/`} className="group block">
        <div className={`${project.tone} relative aspect-[5/4] overflow-hidden rounded-[3px]`}>
          {cover ? (
            <Picture image={cover} alt="" sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]" />
          ) : (
            <Motif category={project.category} variant={index} className="absolute inset-0 h-full w-full p-[9%] text-echo transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />
          )}
        </div>
        <h3 className="mt-6 text-[clamp(1.9rem,3.3vw,3.4rem)] leading-[0.98] transition-colors duration-500 group-hover:text-echo">{project.title}</h3>
        <p className="mt-3 max-w-md">{project.summary}</p>
        <p className="mt-2 text-muted">{project.technologies.join(", ")}</p>
      </Link>
    </article>
  );
}
