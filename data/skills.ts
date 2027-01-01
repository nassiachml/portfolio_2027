export type SkillIcon = "code" | "layers" | "database" | "plug" | "terminal" | "pen" | "video" | "languages";

export interface SkillGroup {
  title: string;
  icon: SkillIcon;
  skills: string[];
}

/** Aucun niveau chiffré : seuls figurent les outils documentés. */
export const skillGroups: SkillGroup[] = [
  { title: "Développement web", icon: "code", skills: ["HTML5", "CSS3", "JavaScript", "PHP", "SQL"] },
  { title: "Frameworks et CMS", icon: "layers", skills: ["Symfony", "React", "Vue.js", "WordPress"] },
  { title: "Bases de données", icon: "database", skills: ["MySQL", "Modélisation MCD / MLD"] },
  {
    title: "Intégration et sécurité",
    icon: "plug",
    skills: ["API REST", "Stripe", "PayPal", "Authentification sécurisée", "Hashage de mots de passe", "Gestion des sessions", "Bases SSL / HTTPS"],
  },
  { title: "Outils et environnement", icon: "terminal", skills: ["Git", "GitHub", "Docker", "Linux", "VS Code", "PhpStorm", "Déploiement sur VPS"] },
  { title: "Design et UX/UI", icon: "pen", skills: ["Figma", "Responsive design", "Mobile first", "Photoshop", "Illustrator", "Canva", "Charte graphique"] },
  {
    title: "Audiovisuel",
    icon: "video",
    skills: ["Caméras Canon et Blackmagic", "Captation", "Réalisation", "Son", "Éclairage", "OBS", "Premiere Pro", "Montage"],
  },
  { title: "Langues", icon: "languages", skills: ["Français, courant", "Anglais, B1"] },
];
