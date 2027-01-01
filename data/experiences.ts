export interface Experience {
  organisation: string;
  role: string;
  period: string;
  place?: string;
  missions: string[];
  environment?: string[];
  /** Slugs de data/projects.ts */
  projects?: string[];
  /** Affiche la photo de tournage. */
  photo?: boolean;
}

/** Source : CV de décembre 2026. */
export const experiences: Experience[] = [
  {
    organisation: "KSPORTS",
    role: "Stage, développeuse web",
    period: "Avril – juillet 2026",
    place: "Troyes",
    missions: [
      "Refonte complète du site BoxnFit, de la conception UX/UI à la mise en production.",
      "Développement d'un thème WordPress sur mesure et de templates adaptés aux besoins du club.",
      "Intégration de la boutique en ligne WooCommerce et du parcours de réservation Bsport.",
      "Référencement local, avec une vingtaine de pages d'atterrissage.",
      "Migration du site et tests responsive.",
    ],
    environment: ["WordPress", "PHP", "JavaScript", "HTML", "CSS", "WooCommerce", "Bsport"],
    projects: ["boxnfit"],
  },
  {
    organisation: "Sira Masterclass",
    role: "Bénévole, assistante community manager",
    period: "Depuis juillet 2025",
    missions: [
      "Création d'affiches, de visuels et de posts pour promouvoir les cours et ateliers éducatifs de l'organisation.",
      "Création de contenus pour le Centre Culturel des Chartreux.",
    ],
    projects: ["affiches-sira-masterclass", "contenus-reseaux-sociaux"],
  },
  {
    organisation: "Ycom Digitale",
    role: "Stage, développeuse web",
    period: "Avril – juillet 2025",
    place: "Troyes",
    missions: [
      "Conception et développement de deux sites web, pour un club sportif et un centre culturel.",
      "Intégration d'un système d'inscription et de dons en ligne avec paiement.",
      "Développement de plugins WordPress personnalisés.",
      "Identité visuelle, UX/UI et intégration responsive.",
      "Gestion des projets de la conception au déploiement.",
    ],
    environment: ["WordPress", "PHP", "MySQL", "JavaScript", "Stripe"],
    projects: ["as-chartreux-troyes", "centre-culturel-des-chartreux"],
  },
  {
    organisation: "Makto Design",
    role: "Développement web",
    period: "Septembre 2024",
    place: "Troyes",
    missions: [
      "Réalisation du site vitrine responsive d'un graphiste, avec mise en avant de son portfolio.",
      "Formulaires personnalisés de contact et de devis.",
      "Page RGPD et optimisation SEO, dans le respect d'un cahier des charges précis.",
    ],
    environment: ["HTML", "CSS", "JavaScript", "PHP"],
    projects: ["makto-design"],
  },
  {
    organisation: "WebTV, IUT de Troyes",
    role: "Cheffe et technicienne plateau",
    period: "Depuis 2023",
    place: "Troyes",
    missions: [
      "Organisation du plateau : espaces, caméras, branchements et vérifications techniques.",
      "Interface entre la régie et le plateau, résolution rapide des problèmes techniques.",
      "Accueil et placement des invités.",
      "Captation et encadrement technique d'événements.",
    ],
    environment: ["Caméras Canon et Blackmagic", "OBS", "Son", "Éclairage"],
    projects: ["remise-des-diplomes-iut", "festival-premieres-marches", "tedxutt-2024"],
    photo: true,
  },
];

export const earlierExperiences: Experience[] = [
  {
    organisation: "Fédération Française d'Athlétisme",
    role: "Officielle de compétition",
    period: "Juin 2020",
    place: "Reims",
    missions: ["Respect des règles techniques, chronométrage, mesure et gestion des résultats."],
  },
  {
    organisation: "Micronet",
    role: "Stage d'observation",
    period: "Mai – juin 2020",
    place: "Troyes",
    missions: ["Conception, vente et réparation d'ordinateurs, relation client."],
  },
];
