export interface SkillGroup {
  title: string;
  skills: string[];
}

/** Aucun niveau chiffré : seuls figurent les outils documentés. */
export const skillGroups: SkillGroup[] = [
  { title: "Développement web", skills: ["HTML5", "CSS3", "JavaScript", "PHP", "SQL"] },
  { title: "Frameworks et CMS", skills: ["Symfony", "React", "Vue.js", "WordPress"] },
  { title: "Bases de données", skills: ["MySQL", "Modélisation MCD / MLD"] },
  {
    title: "Intégration et sécurité",
   
    skills: ["API REST", "Stripe", "PayPal", "Authentification sécurisée", "Hashage de mots de passe", "Gestion des sessions", "Bases SSL / HTTPS"],
  },
  { title: "Outils et environnement", skills: ["Git", "GitHub", "Docker", "Linux", "VS Code", "PhpStorm", "Déploiement sur VPS"] },
  { title: "Design et UX/UI", skills: ["Figma", "Responsive design", "Mobile first", "Photoshop", "Illustrator", "Canva", "Charte graphique"] },
  {
    title: "Audiovisuel",
   
    skills: ["Caméras Canon et Blackmagic", "Captation", "Réalisation", "Son", "Éclairage", "OBS", "Premiere Pro", "Montage"],
  },
  { title: "Langues", skills: ["Français, courant", "Anglais, B1"] },
];
