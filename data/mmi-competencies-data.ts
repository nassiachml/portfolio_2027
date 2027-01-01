export type MmiCompetency = {
  code: string;
  label: string;
  projectIds: number[];
};

export type MmiDomain = {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  competencies: MmiCompetency[];
};

export const mmiDomains: MmiDomain[] = [
  {
    id: "concevoir",
    title: "Concevoir",
    subtitle:
      "Concevoir ou co-concevoir une réponse stratégique pertinente à une problématique complexe",
    color: "#66383a",
    competencies: [
      {
        code: "AC32.01",
        label:
          "Projeter les futurs possibles d'une organisation, marque, service ou secteur",
        projectIds: [21, 27, 29, 30, 31, 32, 26, 34],
      },
      {
        code: "AC32.02",
        label:
          "Co-construire un produit ou service de manière itérative (UX, idéation, tests)",
        projectIds: [21, 22, 34, 24, 18, 29, 1, 2, 3, 23],
      },
      {
        code: "AC32.03",
        label: "Concevoir et mettre en œuvre une communication 360, plurimédia ou transmédia",
        projectIds: [8, 30, 31, 32, 4],
      },
      {
        code: "AC32.04",
        label:
          "Construire des outils de validation et de suivi (KPIs, tableaux de bord, référencement…)",
        projectIds: [25, 16, 35, 36, 37, 38, 9],
      },
    ],
  },
  {
    id: "exprimer",
    title: "Exprimer",
    subtitle:
      "Exprimer un message avec les médias numériques pour informer et communiquer",
    color: "#4d5a3f",
    competencies: [
      {
        code: "AC33.01",
        label: "Adopter et justifier une démarche originale et personnelle dans ses productions",
        projectIds: [33, 27, 28, 11, 12, 30, 32],
      },
      {
        code: "AC33.02",
        label:
          "Concevoir un design system et en produire les éléments visuels, graphiques ou sonores",
        projectIds: [27, 28, 12, 4, 21, 22, 34, 29],
      },
      {
        code: "AC33.03",
        label: "Maîtriser les étapes de production d'un projet multimédia",
        projectIds: [5, 6, 7, 10, 11, 33, 8],
      },
      {
        code: "AC33.04",
        label:
          "Produire les éléments pour une expérience sophistiquée (immersive, interactive…)",
        projectIds: [33, 32, 30, 18, 31],
      },
      {
        code: "AC33.05",
        label: "Appréhender les enjeux liés à la direction artistique",
        projectIds: [27, 28, 30, 31, 32, 12],
      },
    ],
  },
  {
    id: "developper",
    title: "Développer",
    subtitle: "Développer pour le web et les médias numériques",
    color: "#6e673f",
    competencies: [
      {
        code: "AC34.01",
        label: "Développer à l'aide d'un framework de développement côté client",
        projectIds: [25, 21, 22, 34, 29, 17, 18, 19, 20, 13, 14, 15, 16, 24, 33, 35],
      },
      {
        code: "AC34.02",
        label: "Développer à l'aide d'un framework de développement côté serveur",
        projectIds: [1, 2, 3, 36, 9],
      },
      {
        code: "AC34.03",
        label: "Développer des dispositifs interactifs sophistiqués",
        projectIds: [17, 18, 19, 20, 13, 24, 23, 33, 16, 25],
      },
      {
        code: "AC34.04",
        label: "Concevoir et développer des composants logiciels, plugins ou extensions",
        projectIds: [2, 36, 14, 15, 26, 1],
      },
      {
        code: "AC34.05",
        label: "Maîtriser l'hébergement et le déploiement d'applications",
        projectIds: [35, 36, 37, 38, 1, 2, 3, 9, 25],
      },
    ],
  },
  {
    id: "entreprendre",
    title: "Entreprendre",
    subtitle: "Entreprendre dans le secteur du numérique",
    color: "#7d4a4d",
    competencies: [
      {
        code: "AC35.01",
        label: "Piloter un produit, un service ou une équipe",
        projectIds: [21, 22, 34, 25, 16],
      },
      {
        code: "AC35.02",
        label: "Maîtriser la qualité en projet Web ou multimédia",
        projectIds: [35, 36, 37, 38, 9, 25, 21, 22],
      },
      {
        code: "AC35.03",
        label:
          "Concevoir un projet d'entreprise innovante (nom, identité, forme juridique, ton de marque)",
        projectIds: [26, 27, 28, 21, 29, 3],
      },
      {
        code: "AC35.04",
        label: "Défendre un projet de manière convaincante",
        projectIds: [25, 29, 30, 27, 35],
      },
    ],
  },
];
