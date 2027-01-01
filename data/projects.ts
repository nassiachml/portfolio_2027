export const categories = ["Développement", "Graphisme", "Communication", "Audiovisuel et WebTV"] as const;
export type Category = (typeof categories)[number];

export const disciplines = [
  "Développement web",
  "Design d'interface",
  "Création graphique",
  "Captation et plateau",
  "Gestion de projet",
] as const;
export type Discipline = (typeof disciplines)[number];

/** Fond du projet dans la galerie et sur sa page (voir les tons dans app/globals.css). */
export type Tone = "tone-foret" | "tone-bordeaux" | "tone-bordeaux-old" | "tone-kaki" | "tone-noir";

/**
 * Pour ajouter des captures : les déposer dans assets/projects/<slug>/ (01-..., 02-...).
 * La première sert de couverture, un nom finissant par "mobile" est présenté comme un téléphone. Les champs facultatifs absents sont masqués sur le site.
 */
export interface Project {
  slug: string;
  title: string;
  category: Category;
  tone: Tone;
  summary: string;
  role: string;
  period?: string;
  disciplines: Discipline[];
  technologies: string[];
  context?: string;
  problem?: string;
  objectives?: string[];
  work: string[];
  result?: string;
  link?: string;
  github?: string;
  /** Textes alternatifs, par nom de fichier sans extension. */
  imageAlts?: Record<string, string>;
  imageNote?: string;
}

export const projects: Project[] = [
  {
    slug: "as-chartreux-troyes",
    title: "AS Chartreux Troyes",
    category: "Développement",
    tone: "tone-foret",
    summary: "Site officiel d'un club de football, avec inscriptions et dons en ligne.",
    role: "Conception et développement",
    period: "Avril – juillet 2025",
    disciplines: ["Développement web", "Design d'interface", "Gestion de projet"],
    technologies: ["WordPress", "PHP", "Stripe", "CSS3"],
    context: "Projet réalisé pendant mon stage chez Ycom Digitale, pour un club de football formateur de Troyes.",
    objectives: ["Permettre l'inscription en ligne.", "Recevoir des dons avec un paiement sécurisé."],
    work: [
      "Conception et développement sur mesure.",
      "Intégration du système d'inscription en ligne.",
      "Système de dons avec paiement sécurisé.",
      "Plugins WordPress personnalisés.",
      "Design responsive.",
    ],
    link: "https://aschartreux.com",
    imageNote: "Captures du site en ligne, janvier 2027.",
    imageAlts: {
      "01-accueil": "Page d'accueil du site de l'A.S. des Chartreux, sur fond bleu nuit avec le nom du club en vert.",
      "02-tournois": "Haut de page du site : commande à la buvette et suivi des tournois en direct.",
      "03-stage": "Présentation d'un stage de futsal pendant les vacances, avec dates et inscription.",
    },
  },
  {
    slug: "centre-culturel-des-chartreux",
    title: "Centre Culturel des Chartreux",
    category: "Développement",
    tone: "tone-bordeaux",
    summary: "Site du centre culturel, avec gestion des événements et inscriptions.",
    role: "Conception et développement",
    period: "Avril – juillet 2025",
    disciplines: ["Développement web", "Design d'interface", "Gestion de projet"],
    technologies: ["WordPress", "PHP", "MySQL", "JavaScript"],
    context: "Second site réalisé pendant mon stage chez Ycom Digitale, pour le Centre Culturel des Chartreux, à Troyes.",
    work: [
      "Développement complet sur mesure.",
      "Gestion des événements.",
      "Système d'inscription.",
      "Interface d'administration personnalisée.",
    ],
    link: "https://3c-chartreux.fr",
    imageNote: "Captures du site en ligne, janvier 2027.",
    imageAlts: {
      "01-accueil": "Page d'accueil du site : horaires de prières et photo de lanternes sur fond sombre.",
      "09-mobile": "Version mobile du site, avec les horaires de prières et le menu.",
      "02-rubriques": "Trois rubriques du site présentées dans des cadres en forme d'arche colorée.",
    },
  },
  {
    slug: "makto-design",
    title: "Makto Design",
    category: "Développement",
    tone: "tone-kaki",
    summary: "Site vitrine d'un graphiste, avec portfolio et demandes de devis.",
    role: "Développement web",
    period: "Septembre 2024",
    disciplines: ["Développement web", "Design d'interface"],
    technologies: ["HTML5", "CSS3", "JavaScript", "PHP"],
    context: "Site vitrine présentant les services et le portfolio d'un graphiste, réalisé selon un cahier des charges précis.",
    objectives: ["Mettre en avant le portfolio.", "Faciliter les prises de contact et les demandes de devis.", "Améliorer la visibilité en ligne."],
    work: [
      "Site vitrine responsive.",
      "Formulaires personnalisés de contact et de devis.",
      "Mise en avant du portfolio.",
      "Page RGPD et optimisation SEO.",
    ],
  },
  {
    slug: "boxnfit",
    title: "BoxnFit",
    category: "Développement",
    tone: "tone-noir",
    summary: "Refonte du site d'une salle de boxe : thème sur mesure, boutique et réservation.",
    role: "Conception UX/UI et développement",
    period: "Avril – juillet 2026",
    disciplines: ["Développement web", "Design d'interface", "Gestion de projet"],
    technologies: ["WordPress", "PHP", "JavaScript", "WooCommerce", "Bsport"],
    context: "Projet réalisé pendant mon stage chez KSPORTS, pour le club BoxnFit de Troyes.",
    objectives: ["Refondre entièrement le site.", "Intégrer la vente en ligne et la réservation des cours.", "Renforcer le référencement local."],
    work: [
      "Conception UX/UI.",
      "Développement d'un thème WordPress sur mesure.",
      "Templates personnalisés et fonctionnalités adaptées aux besoins du club.",
      "Intégration de WooCommerce et du parcours de réservation Bsport.",
      "Référencement local et mots-clés ciblés.",
      "Migration, tests responsive et mise en production.",
    ],
    result: "Site mis en production, avec une vingtaine de pages d'atterrissage.",
    link: "https://boxnfit.fr",
    imageNote: "Captures du site en ligne, janvier 2027.",
    imageAlts: {
      "01-accueil": "Page d'accueil de BoxnFit : « La boxe, pour tous » sur une photo d'entraînement.",
      "09-mobile": "Version mobile de la page d'accueil de BoxnFit.",
      "02-cours": "Présentation des cours de boxe pour adultes, étudiants et enfants.",
      "03-planning": "Planning des cours avec réservation en ligne.",
    },
  },
  {
    slug: "affiches-sira-masterclass",
    title: "Affiches Sira Masterclass",
    category: "Graphisme",
    tone: "tone-bordeaux-old",
    summary: "Affiches et visuels pour les cours et ateliers éducatifs de Sira Masterclass.",
    role: "Création graphique, bénévole",
    period: "Depuis juillet 2025",
    disciplines: ["Création graphique"],
    technologies: ["Photoshop", "Illustrator", "Figma"],
    context: "Sira Masterclass est une organisation qui propose des cours et des ateliers éducatifs.",
    work: ["Affiches promotionnelles.", "Visuels pour les réseaux sociaux.", "Identité visuelle cohérente d'un support à l'autre."],
  },
  {
    slug: "remise-des-diplomes-iut",
    title: "Remise des diplômes IUT",
    category: "Audiovisuel et WebTV",
    tone: "tone-noir",
    summary: "Captation de la remise des diplômes de l'IUT de Troyes, au Cube.",
    role: "Cadreuse",
    period: "Décembre 2024",
    disciplines: ["Captation et plateau"],
    technologies: ["Caméras Canon", "OBS", "Éclairage"],
    work: ["Cadrage de la cérémonie.", "Gestion du plateau technique.", "Captation multicaméra.", "Coordination avec la régie."],
  },
  {
    slug: "festival-premieres-marches",
    title: "Festival Premières Marches",
    category: "Audiovisuel et WebTV",
    tone: "tone-foret",
    summary: "Plateau de la cérémonie de clôture, au cinéma CGR de Troyes.",
    role: "Cheffe et technicienne plateau",
    period: "Mai 2024",
    disciplines: ["Captation et plateau", "Gestion de projet"],
    technologies: ["Blackmagic", "Son", "Éclairage", "OBS"],
    work: ["Direction du plateau.", "Gestion technique.", "Coordination de l'équipe.", "Captation de la cérémonie."],
  },
  {
    slug: "tedxutt-2024",
    title: "TEDxUTT 2024",
    category: "Audiovisuel et WebTV",
    tone: "tone-bordeaux",
    summary: "Émission et interviews autour de l'événement TEDxUTT, à l'UTT.",
    role: "Cheffe et technicienne plateau",
    period: "2024",
    disciplines: ["Captation et plateau", "Gestion de projet"],
    technologies: ["Multicaméra", "OBS", "Son"],
    work: ["Direction du plateau.", "Interface entre la régie et le plateau.", "Résolution des problèmes techniques.", "Captation en direct."],
  },
  {
    slug: "contenus-reseaux-sociaux",
    title: "Contenus réseaux sociaux",
    category: "Communication",
    tone: "tone-kaki",
    summary: "Création de contenus et community management pour Sira Masterclass.",
    role: "Assistante community manager, bénévole",
    period: "Depuis juillet 2025",
    disciplines: ["Création graphique", "Gestion de projet"],
    technologies: ["Photoshop", "Illustrator", "Canva"],
    work: ["Stratégie de contenu.", "Création des visuels.", "Planning éditorial.", "Échanges avec la communauté."],
  },
];
