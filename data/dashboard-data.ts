// Données extraites du portfolio (alignées sur components/Portfolio.tsx)
export const stats = {
  projects: 38,
  technologies: 15,
  activeProjects: 8,
};

export const projectTypes = [
  { name: "Développement", count: 24, color: "#cfc6a3" },
  { name: "Graphisme", count: 4, color: "#938a61" },
  { name: "Communication", count: 4, color: "#a3686a" },
  { name: "WebTV & Loisirs", count: 2, color: "#7f9468" },
  { name: "Audiovisuel", count: 4, color: "#f4f1ea" },
];

export const stackDistribution = [
  { name: "Front-end", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { name: "Back-end", items: ["PHP", "Symfony", "MySQL", "WordPress"] },
  { name: "UI/UX", items: ["Figma", "Photoshop", "Illustrator"] },
  { name: "Audiovisuel", items: ["OBS", "Premiere Pro", "Captation"] },
];

export const topTechnologies = ["Next.js", "React", "TypeScript", "Symfony", "WordPress", "PHP", "Tailwind CSS", "Framer Motion"];

// Projets à la une (sélection diversifiée du portfolio)
export const featuredProjects = [
  {
    id: 25,
    title: "Mini Dashboard Personnel",
    type: "Développement",
    stack: ["Next.js", "React", "TypeScript", "Framer Motion"],
    badge: "Fictif",
    link: "/dashboard",
  },
  {
    id: 34,
    title: "FitTrack - Application Bien-être / Fitness",
    type: "Développement",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    badge: "Fictif",
    link: "/fitness",
  },
  {
    id: 27,
    title: "URBANA Studio - Identité Visuelle",
    type: "Graphisme",
    stack: ["Branding", "Logo Design", "Direction Artistique"],
    badge: "Fictif",
    link: "/portfolio/urbana-branding",
  },
  {
    id: 29,
    title: "Landing Page Marketing - Flowly",
    type: "Développement",
    stack: ["Next.js", "React", "TypeScript", "Marketing"],
    badge: "Fictif",
    link: "/landing-flowly",
  },
  {
    id: 30,
    title: "Campagne 360° - Silence",
    type: "Communication",
    stack: ["Communication", "Direction Artistique", "Storytelling"],
    badge: "Fictif",
    link: "/portfolio/silence-campaign",
  },
  {
    id: 33,
    title: "Visual Soundscape - Animation Interactive",
    type: "Audiovisuel",
    stack: ["Canvas API", "React", "TypeScript", "WebGL"],
    badge: "Fictif",
    link: "/visual-soundscape",
  },
];
