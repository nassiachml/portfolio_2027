import { getProject } from "./projects";
import { seoProjects } from "./seo-projects";

export interface CaseStudy {
  id: number;
  slug: string;
  role: string;
  period?: string;
  context: string;
  objectives: string[];
  work: { title?: string; items: string[] }[];
  /** Résultat observable seulement. Absent : la rubrique n’apparaît pas. */
  result?: string;
  images?: { src: string; alt: string }[];
  /** Apprentissages. Absent : la rubrique n’apparaît pas. */
  learned?: string[];
}

/** Travail réalisé, repris des fiches SEO sans leurs rubriques de contexte et de bilan. */
const seoWork = (id: number) =>
  seoProjects
    .find((project) => project.id === id)!
    .sections.filter(({ title }) => !/^(Contexte|Stack technique|Résultats?)$/.test(title));

/** L’ordre de cette liste est celui de l’accueil et de l’index. */
export const caseStudies: CaseStudy[] = [
  {
    id: 36,
    slug: "boxnfit",
    role: "Conception UX/UI, développement WordPress et SEO",
    period: "Avril à juillet 2026",
    context:
      "Projet réalisé pendant mon stage chez KSPORTS. La salle de boxe troyenne voulait être trouvée localement, notamment par les étudiants et par les personnes qui comparent les clubs.",
    objectives: ["Passer d’un thème Divi à un thème sur mesure.", "Répondre à des recherches locales précises."],
    work: [
      {
        title: "Refonte du site",
        items: [
          "Conception UX/UI et modèles de pages personnalisés.",
          "Intégration de la boutique WooCommerce et du parcours de réservation Bsport.",
          "Migration, tests responsive et mise en production.",
        ],
      },
      ...seoWork(36),
    ],
    result: "Le site est en ligne, avec une vingtaine de pages consacrées aux recherches locales.",
    images: [{ src: "/captures/boxnfit-2.webp", alt: "Présentation des cours de boxe pour adultes, étudiants et enfants." }],
  },
  {
    id: 35,
    slug: "taxi-driver-10",
    role: "Audit SEO et développement",
    context:
      "Projet réalisé en période de stage. Le site de cette entreprise de taxi troyenne comptait une vingtaine de pages locales, avec des descriptions génériques et des pages qui se faisaient concurrence.",
    objectives: ["Consolider le référencement existant.", "Positionner le site sur les transferts vers les aéroports, le tourisme et le chauffeur privé."],
    work: seoWork(35),
    result: "Dix pages reliées entre elles sont en ligne. Le score SEO de Lighthouse est de 100 sur 100, mesuré en janvier 2027.",
  },
  {
    id: 1,
    slug: "as-chartreux",
    role: "Conception et développement",
    period: "Avril à juillet 2025",
    context: "Projet réalisé pendant mon stage chez Ycom Digitale, pour un club de football troyen.",
    objectives: ["Permettre l’inscription en ligne.", "Recevoir des dons avec un paiement sécurisé."],
    work: [
      {
        items: [
          "Conception et développement sur mesure.",
          "Intégration du système d’inscription.",
          "Système de dons avec paiement par Stripe.",
          "Plugins WordPress personnalisés.",
          "Design responsive.",
        ],
      },
    ],
    result: "Le site est en ligne.",
    images: [
      { src: "/captures/as-chartreux-2.webp", alt: "Page du site : commande à la buvette et suivi des tournois." },
      { src: "/captures/as-chartreux-3.webp", alt: "Présentation d’un stage de futsal, avec dates et inscription." },
    ],
  },
  {
    id: 2,
    slug: "centre-culturel-des-chartreux",
    role: "Conception et développement",
    period: "Avril à juillet 2025",
    context:
      "Projet réalisé pendant mon stage chez Ycom Digitale. Le centre culturel avait besoin d’un nouveau site, capable de gérer les inscriptions à ses cours.",
    objectives: ["Refondre entièrement le site.", "Permettre l’inscription et le paiement en ligne.", "Donner aux élèves un espace personnel."],
    work: [
      {
        title: "Inscription",
        items: [
          "Développement d’un plugin WordPress dédié.",
          "Formulaire avec validation et enregistrement en base de données.",
          "Paiement avec Stripe et PayPal, réalisé en mode test.",
          "Redirection après paiement et e-mail de confirmation.",
        ],
      },
      { title: "Espace élève", items: ["Connexion et inscription.", "Parcours choisi, horaires et devoirs."] },
      {
        title: "Interface et mise en ligne",
        items: ["Adaptation du thème Istiqbal-101.", "UX/UI et responsive design.", "Référencement et mise en ligne sur Hostinger."],
      },
    ],
    result: "Le site est en ligne.",
    images: [{ src: "/captures/3c-chartreux-2.webp", alt: "Trois rubriques du site, présentées dans des cadres en forme d’arche." }],
  },
  {
    id: 37,
    slug: "e-wattsun",
    role: "Stratégie et rédaction SEO, intégration",
    context: "Projet réalisé en période de stage, pour un électricien troyen qui recentrait son activité sur quatre services.",
    objectives: ["Concentrer le référencement sur les quatre services prioritaires.", "Cibler Troyes et le département de l’Aube."],
    work: seoWork(37),
    result: "La page principale et les quatre pages de services sont en ligne.",
  },
  {
    id: 38,
    slug: "afs-maintenance",
    role: "Audit, rédaction SEO et intégration",
    context: "Projet réalisé en période de stage, pour un spécialiste troyen des ascenseurs et des automatismes.",
    objectives: ["Renforcer la visibilité du site.", "Distinguer les offres aux professionnels et aux particuliers."],
    work: seoWork(38),
    result: "Les deux pages piliers et leurs huit pages de services sont en ligne.",
    learned: [
      "Organiser un site en cocons sémantiques, pour que deux pages ne visent pas la même recherche.",
      "Écrire pour deux publics différents, les professionnels et les particuliers, sur un même site.",
      "Ajouter du CSS sur mesure à Elementor en gardant un affichage responsive.",
    ],
  },
  {
    id: 3,
    slug: "makto-design",
    role: "Développement web",
    period: "Septembre 2024",
    context: "Site vitrine d’un graphiste, réalisé selon un cahier des charges précis.",
    objectives: ["Mettre en avant le portfolio.", "Faciliter les prises de contact et les demandes de devis."],
    work: [
      {
        title: "Intégration",
        items: [
          "Site vitrine responsive en HTML5 et CSS3, avec JavaScript pour les interactions.",
          "Présentation des services et mise en avant du portfolio.",
          "Travail sur l’expérience utilisateur, du premier écran à la prise de contact.",
        ],
      },
      {
        title: "Formulaires",
        items: [
          "Deux formulaires personnalisés : un pour le contact, un pour les devis.",
          "PHP pour la partie serveur.",
        ],
      },
      {
        title: "Données et visibilité",
        items: ["Page RGPD, pour informer sur l’usage des données personnelles.", "Optimisation SEO des pages."],
      },
    ],
    learned: [
      "Traduire un cahier des charges précis en pages et en fonctionnalités.",
      "Penser un formulaire de bout en bout, de la saisie au traitement.",
      "Prendre en compte les données personnelles dès la conception.",
    ],
  },
  {
    id: 9,
    slug: "cinema-utopia",
    role: "Développement web, en groupe",
    context: "Refonte du site du cinéma Utopia de Pont-Sainte-Marie, près de Troyes, menée en groupe.",
    objectives: ["Proposer une interface moderne et facile à parcourir.", "Mettre en avant les films et les soirées spéciales."],
    work: [
      {
        title: "Application Symfony",
        items: [
          "Site développé en PHP avec le framework Symfony.",
          "Section films, avec des fiches détaillées.",
          "Page tarifs et page contact, avec un formulaire dédié.",
        ],
      },
      {
        title: "Interface en SCSS",
        items: [
          "Mise en page responsive et animations.",
          "Identité visuelle cohérente, avec illustrations et photos.",
        ],
      },
      {
        title: "Contenus du cinéma",
        items: [
          "Mise en avant des débats, des dégustations et des rencontres avec des artistes.",
          "Informations pour les séances de groupe et les projets pédagogiques.",
        ],
      },
    ],
    learned: [
      "Structurer un site avec un framework PHP, plutôt que page par page.",
      "Organiser les styles d’un projet avec SCSS.",
      "Avancer à plusieurs sur un même site et accorder nos choix.",
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);

/** Adresse de l’étude de cas d’un projet, s’il en a une. */
export const caseStudyPath = (id: number) => {
  const study = caseStudies.find((item) => item.id === id);
  return study && `/projets/${study.slug}`;
};

export const caseStudyProject = (study: CaseStudy) => getProject(study.id);
