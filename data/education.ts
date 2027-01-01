export interface Education {
  title: string;
  school: string;
  period: string;
  detail?: string;
  /** current : en cours. graduated : diplôme obtenu. past : année d'études. */
  status: "current" | "graduated" | "past";
}

/** Dates issues du CV (décembre 2026). */
export const education: Education[] = [
  {
    title: "Cycle ingénieur, Informatique et Systèmes d'Information (ISI)",
    school: "Université de Technologie de Troyes (UTT)",
    period: "Depuis 2026",
    detail: "Première année du cycle ingénieur",
    status: "current",
  },
  {
    title: "BUT Métiers du Multimédia et de l'Internet",
    school: "IUT de Troyes",
    period: "2023 – 2026",
    detail: "Parcours développement web et dispositifs interactifs",
    status: "graduated",
  },
  {
    title: "Licence de langues, littératures et civilisations étrangères et régionales",
    school: "Comtes de Champagne, Troyes",
    period: "2022 – 2023",
    detail: "Parcours anglais",
    status: "past",
  },
  {
    title: "Baccalauréat général",
    school: "Lycée Chrestien de Troyes",
    period: "2021 – 2022",
    detail: "Mathématiques, physique-chimie, option maths expertes. Mention assez bien",
    status: "graduated",
  },
];
