/** Identité, coordonnées et réglages du site. */
export const site = {
  name: "Nassia Chemlal",
  initials: "NC",
  signature: "Engineering the digital experience.",
  secondarySignature: "From ideas to intelligent digital solutions.",
  title: "Nassia Chemlal, étudiante ingénieure en informatique",
  description:
    "Étudiante ingénieure en Informatique et Systèmes d'Information à l'UTT. Développement web, ingénierie logicielle et expérience utilisateur. À la recherche d'un stage à partir de septembre 2027.",
  intro:
    "Étudiante ingénieure en Informatique et Systèmes d'Information à l'UTT, je conçois et développe des solutions numériques en alliant ingénierie logicielle, développement web et expérience utilisateur.",
  availability: "À la recherche d'un stage · Septembre 2027",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Identifiant public Formspree. Vide : le formulaire ouvre la messagerie du visiteur. */
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "",
};

export const contact = {
  email: "nassia.chemlal@gmail.com",
  phone: { label: "07 66 61 13 06", href: "tel:+33766611306" },
  location: "Troyes et alentours, Genève",
  linkedin: "https://www.linkedin.com/in/nassia-chemlal",
};

export const navigation = [
  { id: "accueil", label: "Accueil" },
  { id: "a-propos", label: "À propos" },
  { id: "formation", label: "Formation" },
  { id: "experiences", label: "Expériences" },
  { id: "competences", label: "Compétences" },
  { id: "projets", label: "Projets" },
  { id: "contact", label: "Contact" },
];

export const about = {
  lead: "Je suis Nassia Chemlal, étudiante en première année du cycle ingénieur Informatique et Systèmes d'Information à l'Université de Technologie de Troyes.",
  paragraphs: [
    "Après l'obtention de mon BUT Métiers du Multimédia et de l'Internet, orienté développement web, j'ai choisi de poursuivre mon parcours vers l'ingénierie informatique.",
    "Mon parcours m'a permis de développer une approche polyvalente de la conception numérique : développement frontend et backend, conception d'interfaces, intégration de solutions et gestion de projets.",
    "Je m'intéresse particulièrement à l'ingénierie logicielle, à l'architecture des applications et à la création de solutions numériques performantes et utiles.",
  ],
  path: [
    { year: "2022", label: "Les langues", detail: "Licence, parcours anglais" },
    { year: "2023", label: "Le web", detail: "BUT MMI, IUT de Troyes" },
    { year: "2026", label: "L'ingénierie", detail: "Cycle ingénieur ISI, UTT" },
  ],
  photo: {
    alt: "Nassia Chemlal, casque micro sur la tête, derrière une caméra de plateau.",
    credit: "En captation. Photo : IUT de Troyes MMI, Studio Magik",
  },
};
