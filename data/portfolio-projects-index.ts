import { caseStudyPath } from "./case-studies";
import { projects } from "./projects";

// Titres et liens des 38 réalisations, pour les compétences MMI du dashboard.
// Tout vient de data/projects.ts : rien à tenir à jour ici.
export type PortfolioProjectRef = {
  id: number;
  title: string;
  link: string;
};

export const portfolioProjectsIndex: Record<number, PortfolioProjectRef> = Object.fromEntries(
  projects.map(({ id, shortTitle, link }) => [id, { id, title: shortTitle, link: link ?? caseStudyPath(id) ?? "/#creations" }]),
);

export const getPortfolioProject = (id: number): PortfolioProjectRef | undefined => portfolioProjectsIndex[id];
