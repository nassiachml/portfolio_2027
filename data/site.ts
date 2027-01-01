/** Identité, coordonnées et réglages du site. */
export const site = {
  name: "Nassia Chemlal",
  initials: "NC",
  signature: "Engineering the digital experience.",
  secondarySignature: "From ideas to intelligent digital solutions.",
  title: "Nassia Chemlal, étudiante ingénieure en informatique",
  description:
    "Étudiante ingénieure en Informatique et Systèmes d'Information à l'UTT. Développement web, ingénierie logicielle et expérience utilisateur. À la recherche d'un stage à partir de septembre 2027.",
  signatureLines: ["Engineering", "the digital", "experience."],
  role: "Étudiante ingénieure en Informatique et Systèmes d'Information à l'UTT.",
  pitch: "Je conçois et développe des solutions numériques, du concept à la réalisation.",
  availability: "Stage ingénieur recherché · Septembre 2027",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Identifiant public Formspree. Vide : le formulaire ouvre la messagerie du visiteur. */
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "",
};

export const contact = {
  email: "nasss.chml@gmail.com",
  location: "Troyes et alentours, Genève",
  linkedin: "https://www.linkedin.com/in/nassia-chemlal",
};

export const navigation = [
  { id: "accueil", label: "Accueil" },
  { id: "a-propos", label: "Parcours" },
  { id: "formation", label: "Formation" },
  { id: "experiences", label: "Expériences" },
  { id: "competences", label: "Compétences" },
  { id: "projets", label: "Projets" },
  { id: "contact", label: "Contact" },
];

/** Le parcours : une phrase en trois temps. */
export const journey = [
  {
    year: "2022",
    caption: "Licence, parcours anglais",
    title: [{ text: "Des langues" }],
    paragraphs: ["Une première année d'études consacrée aux langues, aux littératures et aux civilisations étrangères."],
  },
  {
    year: "2023",
    caption: "BUT MMI, IUT de Troyes",
    title: [{ text: "au web," }],
    paragraphs: [
      "Mon parcours m'a permis de développer une approche polyvalente de la conception numérique : développement frontend et backend, conception d'interfaces, intégration de solutions et gestion de projets.",
    ],
  },
  {
    year: "2026",
    caption: "Cycle ingénieur ISI, UTT",
    title: [{ text: "puis à" }, { text: "l'ingénierie.", echo: true }],
    paragraphs: [
      "Après l'obtention de mon BUT, orienté développement web, j'ai choisi de poursuivre mon parcours vers l'ingénierie informatique.",
      "Je m'intéresse particulièrement à l'ingénierie logicielle, à l'architecture des applications et à la création de solutions numériques performantes et utiles.",
    ],
  },
];

/** Photo affichée avec l'expérience WebTV (assets/a-propos.jpg). */
export const setPhoto = {
  alt: "Nassia Chemlal, casque micro sur la tête, derrière une caméra de plateau.",
  credit: "En captation. Photo : IUT de Troyes MMI, Studio Magik",
};
