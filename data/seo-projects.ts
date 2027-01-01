// Projets SEO repris du projet `portfolio_nass` (ids 35 à 38).
// Les sections servent à la fiche actuelle et pourront alimenter les études de cas.

export type SeoProjectSection = { title: string; items: string[] };

type SeoProjectSource = {
  id: number;
  title: string;
  description: string;
  /** Vide : la carte affiche le fond prévu quand il n'y a pas d'image. */
  image: string;
  link: string;
  technologies: string[];
  context: string;
  summary: string;
  sections: SeoProjectSection[];
};

const sources: SeoProjectSource[] = [
  {
    id: 35,
    title: "Taxi Driver 10 — Optimisation SEO",
    description:
      "Audit et refonte SEO d'un site Next.js 15 pour une entreprise de taxi premium à Troyes. Correction des doublons, metadata et sitemap ; cocon sémantique de 10 pages ; profil SoLocal optimisé pour la visibilité locale. Score Lighthouse SEO 100/100.",
    image: "",
    link: "https://www.taxidriver10.fr/",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Metadata API", "JSON-LD", "SoLocal", "SEO Local"],
    context: "Réalisé pendant une période de stage",
    summary:
      "Site vitrine Next.js pour un service de taxi premium à Troyes et dans l'Aube. Audit technique, correction des fondations SEO et déploiement d'un cocon sémantique complet.",
    sections: [
      {
        title: "Contexte",
        items: [
          "Site existant avec une vingtaine de landing pages locales, metadata génériques, sitemaps obsolètes et cannibalisation de mots-clés.",
          "Objectif : consolider le référencement et positionner le site sur les transferts aéroports, le tourisme et le chauffeur privé.",
        ],
      },
      {
        title: "Stack technique",
        items: [
          "Next.js 15 (App Router, SSG), React 19, TypeScript, Metadata API, JSON-LD.",
          "Middleware de redirections 301, sitemap.ts dynamique, robots.txt, route group SEO, Lighthouse.",
        ],
      },
      {
        title: "Audit technique",
        items: [
          "Cartographie du routage App Router (~40 pages) et inventaire metadata, sitemap, redirections.",
          "Identification des causes des descriptions génériques dans Google.",
          "Plan d'action pour une page pilier et 9 pages filles.",
        ],
      },
      {
        title: "Fondations SEO",
        items: [
          "Metadata complètes sur les pages légales (title, description, canonical).",
          "JsonLd unique et canonicals absolus sur l'ensemble du site.",
          "Suppression de la route dynamique [slug] qui dupliquait les pages locales.",
          "Migration du sitemap legacy vers src/app/sitemap.ts.",
          "Redirections 301 et nettoyage des liens internes inutiles.",
        ],
      },
      {
        title: "Cocon sémantique Aéroports & Circuits Touristiques",
        items: [
          "Architecture en silo : 1 page pilier + 9 pages filles.",
          "Contenu long-form (1 200 à 1 800 mots) orienté intention de recherche.",
          "Metadata complète, JsonLd FAQ, fil d'Ariane et maillage interne contextuel.",
          "Cibles : taxi CDG, Orly, Vatry, Beauvais, Le Bourget, circuits touristiques, Champagne, magasins d'usine.",
        ],
      },
      {
        title: "Audit final",
        items: [
          "Redirections 301 des URLs legacy, nettoyage du sitemap et maillage pilier/footer.",
          "Validation build Next.js et tests HTTP 200 sur les 10 pages du cocon et 37 routes du sitemap.",
        ],
      },
      {
        title: "Profil SoLocal",
        items: [
          "Création et optimisation du profil SoLocal pour augmenter la visibilité locale de Taxi Driver 10.",
          "Renseignement exhaustif des données d'activité : prestations (taxi, transferts aéroports, longue distance, conventionné CPAM), zone d'intervention Troyes et Aube, horaires 24h/7j, coordonnées et moyens de contact.",
          "Description détaillée des services, photos, catégories métier et informations pratiques pour maximiser la présence sur les annuaires et la recherche locale.",
        ],
      },
      {
        title: "Résultats",
        items: [
          "Score Lighthouse SEO 100/100 en production.",
          "10 pages du cocon validées, 37 URLs dans le sitemap dynamique, zéro page orpheline.",
          "Architecture maintenable avec pages SEO isolées dans src/app/(seo)/.",
        ],
      },
    ],
  },
  {
    id: 36,
    title: "BoxnFit — Optimisation SEO",
    description:
      "Refonte SEO d'un site de salle de boxe locale à Troyes : thème custom PHP, Rank Math, JSON-LD (LocalBusiness, FAQPage, WebSite), 20 landing pages longue traîne (étudiants + comparatifs concurrents), maillage interne, rich snippets FAQ et Google Places API.",
    image: "/projects/boxnfit.png",
    link: "https://boxnfit.fr/",
    technologies: ["WordPress", "PHP", "Rank Math SEO", "JSON-LD", "WooCommerce", "Schema.org"],
    context: "Réalisé pendant mon stage chez KSPORTS",
    summary:
      "Refonte SEO technique et éditoriale de boxnfit.fr, salle de boxe et fitness à Troyes. Passage d'un thème Divi vers un thème WordPress sur mesure.",
    sections: [
      {
        title: "Contexte",
        items: [
          "Stratégie de visibilité locale et capture de requêtes longue traîne autour de Troyes (étudiants, salles concurrentes, clubs de boxe).",
        ],
      },
      {
        title: "Stack technique",
        items: [
          "WordPress, thème custom PHP, Rank Math SEO, Schema.org JSON-LD et microdonnées HTML.",
          "WooCommerce, Google Places API (cache transients 24 h).",
        ],
      },
      {
        title: "Architecture SEO on-page",
        items: [
          "Titles et meta descriptions optimisés via filtres Rank Math.",
          "Nettoyage du head : générateur WP, shortlinks et meta Divi en doublon supprimés.",
          "Excerpts raccourcis (25 mots) pour un meilleur contrôle des snippets.",
        ],
      },
      {
        title: "SEO local Troyes / Aube",
        items: [
          "JSON-LD LocalBusiness + SportsActivityLocation (adresse, géo, horaires, zone desservie).",
          "Ciblage sémantique : cours de boxe à Troyes, salle de sport étudiant, etc.",
        ],
      },
      {
        title: "Données structurées",
        items: [
          "FAQPage sur l'accueil, tarifs, cours et 17 pages SEO dédiées.",
          "WebSite + SearchAction, Article/BlogPosting, AggregateRating.",
          "FAQ HTML alignées avec le JSON-LD injecté en footer.",
        ],
      },
      {
        title: "Contenu et maillage interne",
        items: [
          "~20 landing pages SEO en templates dédiés, organisées en silos thématiques.",
          "Segment étudiant (11 pages), alternatives concurrentielles et comparatifs clubs de boxe.",
          "Structure éditoriale : H1 optimisé, sommaire, sections sémantiques, fil d'Ariane, FAQ et liens internes.",
        ],
      },
      {
        title: "SEO technique et accessibilité",
        items: [
          "HTML sémantique, images avec alt descriptifs, tailles d'images custom pour les performances.",
          "Rank Math gère meta, canonical et Open Graph. Le thème injecte le JSON-LD complémentaire.",
        ],
      },
      {
        title: "Blog et e-commerce",
        items: [
          "Templates single.php et archive.php optimisés SEO.",
          "Filtres WooCommerce anti-doublons de données structurées sur la boutique.",
        ],
      },
    ],
  },
  {
    id: 37,
    title: "E-Wattsun — Optimisation SEO",
    description:
      "Stratégie SEO locale WordPress pour un électricien à Troyes : audit, repositionnement sur 4 services prioritaires, cocon sémantique (1 pilier + 4 pages filles), rédaction SEO, templates HTML/CSS sur mesure et maillage interne ciblant Troyes et l'Aube.",
    image: "",
    link: "https://ewattsun.fr/",
    technologies: ["WordPress", "Astra", "HTML", "CSS", "SEO Local", "Rédaction SEO"],
    context: "Réalisé pendant une période de stage",
    summary:
      "Amélioration de la visibilité organique d'ewattsun.fr, électricien et installateur de solutions énergétiques à Troyes et dans l'Aube.",
    sections: [
      {
        title: "Contexte",
        items: [
          "Entreprise spécialisée en électricité générale, bornes IRVE, pompes à chaleur Air/Eau et climatisation réversible.",
          "Recentrage sur le cœur de métier après retrait de plusieurs prestations, avec refonte complète de la stratégie SEO.",
        ],
      },
      {
        title: "Audit et repositionnement",
        items: [
          "Analyse de la structure existante, des services et du positionnement concurrentiel local.",
          "Architecture de contenu repensée pour concentrer le référencement sur les 4 services prioritaires.",
        ],
      },
      {
        title: "Cocon sémantique (1 pilier + 4 pages filles)",
        items: [
          "Pilier : Électricien à Troyes et dans l'Aube.",
          "Fille : Installation électrique et mise aux normes à Troyes.",
          "Fille : Installation de borne de recharge IRVE à Troyes.",
          "Fille : Pompe à chaleur Air/Eau à Troyes.",
          "Fille : Climatisation réversible à Troyes.",
          "Chaque page conçue autour d'un cluster sémantique dédié, sans cannibalisation.",
        ],
      },
      {
        title: "Production des contenus SEO",
        items: [
          "Optimisation des balises Hn, mots-clés stratégiques et SEO local Troyes + Aube.",
          "FAQ optimisées, renforcement E-E-A-T et CTA ciblés pour la conversion.",
        ],
      },
      {
        title: "Développement HTML/CSS",
        items: [
          "Modèles compatibles WordPress / thème Astra, responsive et CSS encapsulé.",
          "Design cohérent : sections réassurance, cartes services et blocs d'appel à l'action.",
        ],
      },
      {
        title: "Maillage interne",
        items: [
          "Liens pilier vers pages filles pour renforcer l'autorité thématique et structurer le cocon local.",
        ],
      },
      {
        title: "Résultat",
        items: [
          "Stratégie SEO locale déployée sur l'électricité, l'IRVE, la PAC et la climatisation.",
          "Ciblage géographique précis sur Troyes et le département de l'Aube.",
        ],
      },
    ],
  },
  {
    id: 38,
    title: "AFS Maintenance — Optimisation SEO",
    description:
      "Refonte SEO WordPress pour une société d'ascenseurs et automatismes à Troyes : audit, 2 cocons sémantiques (pro et particuliers), 2 piliers et 8 pages filles, plus de 20 000 mots rédigés, Rank Math, Elementor et CSS sur mesure.",
    image: "",
    link: "https://afs-maintenance.fr/",
    technologies: ["WordPress", "Elementor", "Rank Math SEO", "HTML", "CSS", "SEO Local"],
    context: "Réalisé pendant une période de stage",
    summary:
      "Refonte SEO complète d'afs-maintenance.fr pour Automatisme Fermeture Service, spécialiste ascenseurs et automatismes à Troyes et dans l'Aube.",
    sections: [
      {
        title: "Contexte",
        items: [
          "Ascenseurs professionnels, accessibilité PMR, portes automatiques, automatismes, portes de garage, volets roulants et portails motorisés.",
          "Objectif : renforcer la visibilité organique via une architecture SEO complète en cocons sémantiques.",
        ],
      },
      {
        title: "Audit et analyse SEO",
        items: [
          "Analyse des activités réelles, intentions de recherche et opportunités locales Troyes / Aube.",
          "Architecture anti-cannibalisation et maillage interne pour renforcer les pages stratégiques.",
        ],
      },
      {
        title: "Cocon sémantique Professionnels (1 pilier + 4 filles)",
        items: [
          "Pilier : maintenance, dépannage et installation d'ascenseurs professionnels à Troyes et dans l'Aube.",
          "Fille : maintenance ascenseur professionnel (préventive, corrective, contrats, réglementation, multi-sites).",
          "Fille : dépannage ascenseur professionnel (urgences, diagnostic, remise en service, sécurité).",
          "Fille : installation ascenseur professionnel (ERP, collectivités, PMR, élévateurs).",
          "Fille : portes automatiques professionnelles (portails, contrôle d'accès, barrières, maintenance).",
        ],
      },
      {
        title: "Cocon sémantique Particuliers (1 pilier + 4 filles)",
        items: [
          "Pilier : portes de garage, volets roulants, portails et automatismes à Troyes.",
          "Fille : porte de garage à Troyes (sectionnelles, basculantes, enroulables, motorisation).",
          "Fille : volet roulant à Troyes (électriques, connectés, solaires, isolation).",
          "Fille : portail motorisé à Troyes (battants, coulissants, automatisation, contrôle d'accès).",
          "Fille : automatismes et motorisations à Troyes (domotique, équipements connectés).",
        ],
      },
      {
        title: "Optimisation technique par page",
        items: [
          "Titles, meta descriptions, mots-clés principaux et URLs SEO-friendly.",
          "H1/H2 ciblés, FAQ SEO, maillage interne, liens externes et structure sémantique complète.",
          "Sommaires interactifs, ancres HTML, CTA optimisés, structure adaptée à Elementor.",
        ],
      },
      {
        title: "Développement front-end",
        items: [
          "CSS personnalisé cohérent avec la charte AFS, compatible Elementor et responsive mobile.",
          "Effets de survol, harmonisation des blocs et optimisation de l'expérience utilisateur.",
        ],
      },
      {
        title: "Optimisation Rank Math",
        items: [
          "Mots-clés, meta descriptions, titres SEO, densité, liens internes/externes et balises Hn.",
        ],
      },
      {
        title: "Résultats",
        items: [
          "Audit SEO complet, 2 pages piliers, 8 pages filles, plus de 20 000 mots de contenu SEO.",
          "Maillage interne optimisé, Rank Math, UX responsive et intégration Elementor WordPress.",
        ],
      },
    ],
  },
];

export const seoProjects = sources.map((project) => ({
  ...project,
  category: "développement" as const,
  subcategory: "seo" as const,
  details: [
    project.summary,
    `Cadre : ${project.context.toLowerCase()}.`,
    ...project.sections.map(({ title, items }) => `${title} : ${items.join(" ")}`),
  ],
}));
