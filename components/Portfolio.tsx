"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github } from "lucide-react";

type ProjectCategory = "tous" | "développement" | "graphisme" | "communication" | "webtv et loisirs" | "audiovisuel";

interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  description: string;
  image: string;
  link?: string;
  github?: string;
  technologies: string[];
  details: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "AS Chartreux Troyes",
    category: "développement",
    description: "Site officiel du club AS Chartreux avec système d'inscription et de dons en ligne",
    image: "/projects/aschartreux.jpg",
    link: "https://aschartreux.fr",
    technologies: ["WordPress", "PHP", "Stripe", "CSS3"],
    details: [
      "Conception et développement sur-mesure",
      "Intégration système d'inscription en ligne",
      "Système de dons avec paiement sécurisé",
      "Plugins WordPress personnalisés",
      "Design responsive et moderne",
    ],
  },
  {
    id: 2,
    title: "Centre Culturel des Chartreux",
    category: "développement",
    description: "Site web du Centre Culturel avec gestion d'événements et inscriptions",
    image: "/projects/3c-chartreux.jpg",
    link: "https://3c-chartreux.fr",
    technologies: ["WordPress", "PHP", "MySQL", "JavaScript"],
    details: [
      "Développement complet sur-mesure",
      "Gestion des événements",
      "Système d'inscription",
      "Interface d'administration personnalisée",
    ],
  },
  {
    id: 3,
    title: "Makto Design",
    category: "développement",
    description: "Site vitrine responsive pour graphiste avec portfolio et formulaires personnalisés",
    image: "/projects/maktodesign.jpg",
    link: "https://maktodesign.com",
    technologies: ["HTML5", "CSS3", "JavaScript", "PHP"],
    details: [
      "Site vitrine responsive",
      "Formulaires personnalisés (contact et devis)",
      "Mise en avant du portfolio",
      "Page RGPD et optimisation SEO",
      "UX/UI optimisée",
    ],
  },
  {
    id: 4,
    title: "Affiches Sira Masterclass",
    category: "graphisme",
    description: "Création de visuels et affiches pour les réseaux sociaux",
    image: "/projects/sira-graphisme.jpg",
    technologies: ["Photoshop", "Illustrator", "Figma"],
    details: [
      "Création de contenu visuel",
      "Affiches promotionnelles",
      "Posts réseaux sociaux",
      "Identité visuelle cohérente",
    ],
  },
  {
    id: 5,
    title: "Remise des diplômes IUT",
    category: "webtv et loisirs",
    description: "Cadreuse pour la remise des diplômes de l'IUT de Troyes",
    image: "/projects/remise-diplomes.jpg",
    technologies: ["Caméras Canon", "OBS", "Éclairage"],
    details: [
      "Cadreuse principale",
      "Gestion du plateau technique",
      "Captation multi-caméras",
      "Coordination avec la régie",
    ],
  },
  {
    id: 6,
    title: "Festival Premières Marches",
    category: "webtv et loisirs",
    description: "Cheffe & Tech plateau pour la cérémonie de clôture",
    image: "/projects/premieres-marches.jpg",
    technologies: ["Blackmagic", "Son", "Éclairage", "OBS"],
    details: [
      "Cheffe de plateau",
      "Gestion technique complète",
      "Coordination équipe",
      "Captation événement majeur",
    ],
  },
  {
    id: 7,
    title: "TEDxUTT 2024",
    category: "webtv et loisirs",
    description: "Cheffe & Tech plateau pour émission et interview",
    image: "/projects/tedx.jpg",
    technologies: ["Multi-caméras", "OBS", "Son professionnel"],
    details: [
      "Cheffe de plateau",
      "Interface régie/plateau",
      "Résolution problèmes techniques",
      "Captation événement live",
    ],
  },
  {
    id: 8,
    title: "Contenus réseaux sociaux",
    category: "communication",
    description: "Community management et création de contenu pour Sira Masterclass",
    image: "/projects/communication.jpg",
    technologies: ["Photoshop", "Illustrator", "Canva"],
    details: [
      "Stratégie de contenu",
      "Création visuels",
      "Planning éditorial",
      "Engagement communauté",
    ],
  },
];

const categories: ProjectCategory[] = [
  "tous",
  "développement",
  "graphisme",
  "communication",
  "webtv et loisirs",
  "audiovisuel",
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("tous");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const filteredProjects =
    selectedCategory === "tous"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="portfolio"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Portfolio</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-bordeaux mx-auto rounded-full mb-8" />
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all capitalize ${
                selectedCategory === category
                  ? "bg-gradient-bordeaux text-white shadow-lg shadow-bordeaux-900/50"
                  : "glass text-gray-300 hover:text-bordeaux-400 hover:border-bordeaux-600"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden hover:border-bordeaux-600 transition-all group cursor-pointer"
                onClick={() => setSelectedProject(project)}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="relative h-48 bg-gradient-to-br from-bordeaux-900 to-bordeaux-800 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-300 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-bordeaux-900/80 backdrop-blur-sm rounded-full text-xs text-bordeaux-200 capitalize">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-bordeaux-900/30 border border-bordeaux-800 rounded text-xs text-bordeaux-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-bordeaux-900/30 border border-bordeaux-800 rounded text-xs text-bordeaux-300">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400 group-hover:text-bordeaux-400 transition-colors">
                      Voir les détails →
                    </span>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-bordeaux-400 hover:text-bordeaux-300"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-strong rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 bg-gradient-to-br from-bordeaux-900 to-bordeaux-800">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-2">
                    {selectedProject.title}
                  </h3>
                  <span className="px-3 py-1 bg-bordeaux-900/80 backdrop-blur-sm rounded-full text-sm text-bordeaux-200 capitalize">
                    {selectedProject.category}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  ×
                </button>
              </div>
              <div className="p-8">
                <p className="text-gray-300 mb-6 text-lg">
                  {selectedProject.description}
                </p>
                <div className="mb-6">
                  <h4 className="text-xl font-bold text-bordeaux-400 mb-3">
                    Détails du projet
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.details.map((detail, i) => (
                      <li
                        key={i}
                        className="text-gray-300 flex items-start gap-2"
                      >
                        <span className="text-bordeaux-500 mt-1">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mb-6">
                  <h4 className="text-xl font-bold text-bordeaux-400 mb-3">
                    Technologies utilisées
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-bordeaux-900/30 border border-bordeaux-800 rounded-full text-sm text-bordeaux-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4">
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-bordeaux rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-bordeaux-900/50 transition-all"
                    >
                      <ExternalLink size={18} />
                      <span>Voir le projet</span>
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 glass rounded-lg font-semibold text-white hover:border-bordeaux-600 transition-all"
                    >
                      <Github size={18} />
                      <span>Code source</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

