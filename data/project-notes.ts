/**
 * Récit technique des créations présentées par le texte : rôle, travail réalisé et apprentissages.
 * Il remplace la liste « Détails du projet » dans la fiche.
 */
export interface ProjectNotes {
  role: string;
  period?: string;
  work: { title: string; items: string[] }[];
  learned: string[];
}

export const projectNotes: Record<number, ProjectNotes> = {
  // Affiches Sira Masterclass
  4: {
    role: "Création graphique, bénévole",
    period: "Depuis juillet 2025",
    work: [
      {
        title: "Création",
        items: ["Affiches promotionnelles pour des cours et des ateliers éducatifs.", "Visuels composés avec Photoshop, Illustrator et Figma."],
      },
      {
        title: "Déclinaison",
        items: ["Adaptation des visuels aux publications pour les réseaux sociaux.", "Une identité cohérente d’un support à l’autre."],
      },
    ],
    learned: [
      "Hiérarchiser une information pour qu’elle se comprenne en quelques secondes.",
      "Construire des visuels réutilisables plutôt que repartir de zéro à chaque annonce.",
    ],
  },
  // Festival Premières Marches
  6: {
    role: "Cheffe et technicienne plateau",
    period: "Mai 2024, cinéma CGR de Troyes",
    work: [
      {
        title: "Installation",
        items: ["Organisation du plateau et placement des caméras.", "Branchements, puis vérifications techniques avant la cérémonie."],
      },
      {
        title: "Captation",
        items: ["Captation de la cérémonie de clôture, avec du matériel Blackmagic et OBS.", "Gestion du son et de l’éclairage.", "Coordination de l’équipe sur le plateau."],
      },
    ],
    learned: [
      "Préparer et tester une installation avant un événement qui ne se rejoue pas.",
      "Répartir les tâches d’une équipe et garder une vue d’ensemble.",
    ],
  },
  // TEDxUTT 2024
  7: {
    role: "Cheffe et technicienne plateau",
    period: "2024, Université de Technologie de Troyes",
    work: [
      {
        title: "Plateau et régie",
        items: ["Captation en direct à plusieurs caméras, avec OBS et une prise de son professionnelle.", "Liaison permanente entre la régie et le plateau, pour l’émission et les interviews."],
      },
      {
        title: "Dépannage",
        items: ["Contrôle des branchements et du matériel.", "Résolution des problèmes techniques pendant le tournage."],
      },
    ],
    learned: [
      "Chercher la cause d’une panne avec méthode, même sous la pression du direct.",
      "Transmettre une information courte et claire entre deux équipes.",
    ],
  },
  // Réseaux sociaux Sira
  8: {
    role: "Assistante community manager, bénévole",
    period: "Depuis juillet 2025",
    work: [
      {
        title: "Organisation",
        items: ["Stratégie de contenu pour Sira Masterclass.", "Planning éditorial des publications."],
      },
      {
        title: "Production",
        items: ["Visuels réalisés avec Photoshop, Illustrator et Canva.", "Échanges avec la communauté."],
      },
    ],
    learned: [
      "Planifier une production régulière et tenir un calendrier.",
      "Adapter un même message à son public et à son format.",
    ],
  },
  // CinéTalk
  10: {
    role: "Régie, habillage graphique et montage",
    work: [
      {
        title: "Diffusion en direct",
        items: [
          "Création du compte Twitch et configuration des alertes.",
          "Configuration d’OBS pour la diffusion.",
          "Animation du chat pendant le direct.",
        ],
      },
      {
        title: "Habillage",
        items: ["Logo, bannières, overlays et vidéo d’attente.", "Transitions d’introduction et de fin, avec After Effects."],
      },
      {
        title: "Tournage et montage",
        items: [
          "Caméra, son et éclairage.",
          "Raccord des plans et synchronisation de l’image et du son dans Premiere Pro.",
          "Coordination avec les invités, un cascadeur professionnel et un cinéphile.",
          "Rediffusion sur YouTube.",
        ],
      },
    ],
    learned: [
      "Comprendre une chaîne de diffusion complète, de la caméra au spectateur.",
      "Anticiper les incidents : en direct, chaque réglage se prépare avant.",
      "Passer d’un rôle à l’autre, entre technique, graphisme et échanges avec le public.",
    ],
  },
  // Devers Troyes
  12: {
    role: "Création graphique",
    work: [
      {
        title: "Diagnostic",
        items: ["Analyse de l’identité existante du club.", "Objectif : refléter son dynamisme et son esprit communautaire."],
      },
      {
        title: "Logotype",
        items: ["Formes low poly, pour relier la nature et la salle d’escalade.", "Initiales du club intégrées au dessin."],
      },
      {
        title: "Système graphique",
        items: [
          "Quatre couleurs, chacune avec un sens : jaune pour l’enthousiasme, bleu pour la stabilité, violet pour la créativité, rouge pour la passion.",
          "Gill Sans MT pour la lisibilité, Bebas Neue pour l’énergie.",
          "Direction photographique centrée sur les grimpeurs, dans des lieux lumineux.",
        ],
      },
      {
        title: "Déclinaisons",
        items: ["Charte appliquée au print et au numérique.", "Maquettes d’affiches, de publications et de vêtements."],
      },
    ],
    learned: [
      "Partir d’un diagnostic avant de dessiner une solution.",
      "Concevoir un système de règles simples, que d’autres peuvent réutiliser.",
      "Justifier chaque choix, de la forme du logo à la couleur.",
    ],
  },
};
