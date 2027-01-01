// Parcours, expériences et compétences. Sources : portfolio d’origine et CV de décembre 2026.

export interface Experience {
  organisation: string;
  role: string;
  period: string;
  place?: string;
  missions: string[];
  /** Identifiants des réalisations liées (data/projects.ts). */
  projectIds?: number[];
  /** Faux : l’expérience est préparée mais n’apparaît pas sur le site. */
  published: boolean;
}

export const experiences: Experience[] = [
  {
    organisation: "KSPORTS",
    role: "Stage, développeuse web",
    period: "Avril à juillet 2026",
    place: "Troyes",
    missions: [
      "Refonte complète du site BoxnFit : conception UX/UI et développement WordPress.",
      "Thème sur mesure en PHP, HTML, CSS et JavaScript, avec des fonctionnalités adaptées au club.",
      "Intégration de la boutique WooCommerce et du parcours de réservation Bsport.",
      "Référencement local, avec une vingtaine de pages d’atterrissage.",
      "Migration, tests responsive et mise en production.",
    ],
    projectIds: [36],
    published: true,
  },
  {
    organisation: "Ycom Digitale",
    role: "Stage, développeuse web",
    period: "Avril à juillet 2025",
    place: "Troyes",
    missions: [
      "Conception et développement de deux sites, pour un club sportif et un centre culturel.",
      "Système d’inscription et de dons en ligne, avec paiement.",
      "Plugins WordPress personnalisés, identité visuelle et intégration responsive.",
      "Gestion des projets, de la conception au déploiement.",
    ],
    projectIds: [1, 2],
    published: true,
  },
  {
    organisation: "Sira Masterclass",
    role: "Assistante community manager, bénévole",
    period: "Depuis juillet 2025",
    place: "Troyes",
    missions: [
      "Affiches, visuels et publications pour des cours et ateliers éducatifs, ainsi que pour le Centre Culturel des Chartreux.",
    ],
    projectIds: [4, 8],
    published: true,
  },
  {
    organisation: "Makto Design",
    role: "Développement web",
    period: "Septembre 2024",
    place: "Troyes",
    missions: [
      "Site vitrine responsive d’un graphiste, avec mise en avant de son portfolio.",
      "Formulaires de contact et de devis, page RGPD et référencement.",
    ],
    projectIds: [3],
    published: true,
  },
  {
    organisation: "WebTV de l’IUT de Troyes",
    role: "Cheffe et technicienne plateau",
    period: "Depuis 2023",
    place: "Troyes",
    missions: [
      "Organisation du plateau : espaces, caméras, branchements et vérifications techniques.",
      "Lien entre la régie et le plateau, accueil des invités.",
      "Captation d’événements : remise des diplômes, Festival Premières Marches, TEDxUTT.",
    ],
    projectIds: [5, 6, 7],
    published: true,
  },
  {
    organisation: "Micronet",
    role: "Stage d’observation",
    period: "Mai à juin 2020",
    place: "Troyes",
    missions: ["Conception, vente et réparation d’ordinateurs, relation avec le client."],
    published: true,
  },
  {
    organisation: "Fédération Française d’Athlétisme",
    role: "Officielle de compétition",
    period: "Juin 2020",
    place: "Reims",
    missions: ["Respect des règles, chronométrage, mesure et gestion des résultats. Diplômée Jeune Juge FFA."],
    published: true,
  },
];

export const education = [
  {
    degree: "Cycle ingénieur, Informatique et Systèmes d’Information",
    school: "Université de Technologie de Troyes",
    period: "Depuis 2026",
    detail: "Première année",
  },
  {
    degree: "BUT Métiers du Multimédia et de l’Internet",
    school: "IUT de Troyes",
    period: "2023 à 2026",
    detail: "Développement web et dispositifs interactifs",
  },
  {
    degree: "Licence de langues, littératures et civilisations étrangères et régionales",
    school: "Comtes de Champagne, Troyes",
    period: "2022 à 2023",
    detail: "Parcours anglais",
  },
  {
    degree: "Baccalauréat général",
    school: "Lycée Chrestien de Troyes",
    period: "2021 à 2022",
    detail: "Mathématiques, physique-chimie, option maths expertes. Mention assez bien",
  },
];

/** Aucun niveau chiffré : seuls figurent les outils documentés. */
export const skills = [
  { title: "Langages", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "PHP", "SQL"] },
  { title: "Frameworks et CMS", items: ["React", "Next.js", "Symfony", "Vue.js", "Tailwind CSS", "WordPress"] },
  { title: "Données et paiement", items: ["MySQL", "Stripe", "PayPal"] },
  { title: "Outils", items: ["Git", "GitHub", "Docker", "Linux", "VS Code", "PhpStorm"] },
  { title: "Référencement", items: ["SEO technique", "SEO local", "Données structurées", "Rank Math"] },
  { title: "Design", items: ["Figma", "Responsive design", "Mobile first", "Photoshop", "Illustrator"] },
  { title: "Audiovisuel", items: ["Caméras Canon et Blackmagic", "Captation", "Son", "Éclairage", "OBS", "Premiere Pro"] },
  { title: "Langues", items: ["Français (courant)", "Anglais (B1)"] },
];

export const interests = ["lecture et écriture", "photographie et peinture", "randonnées et sports nautiques", "voyage"];
