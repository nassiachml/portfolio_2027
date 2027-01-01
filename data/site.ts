/** Textes généraux du portfolio. Les coordonnées sont dans data/contact.ts. */
export const site = {
  name: "Nassia Chemlal",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001",
  title: "Nassia Chemlal, étudiante ingénieure en informatique",
  description:
    "Étudiante ingénieure en Informatique et Systèmes d’Information à l’UTT. Développement web et logiciel, 38 réalisations. À la recherche d’un stage ingénieur à partir de septembre 2027.",
};

/** Navigation de l’accueil : les projets d’abord. */
export const navigation = [
  { id: "etudes-de-cas", label: "Études de cas" },
  { id: "applications", label: "Applications" },
  { id: "experimentations", label: "Expérimentations" },
  { id: "creations", label: "Créations" },
  { id: "about", label: "Parcours" },
  { id: "contact", label: "Contact" },
];
