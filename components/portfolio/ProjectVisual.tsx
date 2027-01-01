import { chemin } from "@/lib/chemin";
import Image from "next/image";
import type { Project } from "@/data/projects";

interface Props {
  project: Project;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** Capture du projet. Sans capture, rien n’est affiché : aucun emplacement vide. */
export default function ProjectVisual({ project, sizes, className = "aspect-[16/10]", priority }: Props) {
  if (!project.capture) return null;
  return (
    <span className={`cadre bg-t-line ${className}`}>
      <Image unoptimized src={chemin(project.capture)} alt={`Aperçu de ${project.shortTitle}`} fill sizes={sizes} priority={priority} className="object-cover object-top" />
    </span>
  );
}
