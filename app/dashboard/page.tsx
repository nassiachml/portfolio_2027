"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FolderOpen,
  Code2,
  Rocket,
  BarChart3,
  Layers,
} from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import ProjectCard from "@/components/dashboard/ProjectCard";
import SkillBar from "@/components/dashboard/SkillBar";
import ChartProjects from "@/components/dashboard/ChartProjects";
import ChartStack from "@/components/dashboard/ChartStack";
import MmiCompetenciesSection from "@/components/dashboard/MmiCompetenciesSection";
import {
  stats,
  projectTypes,
  stackDistribution,
  topTechnologies,
  featuredProjects,
} from "@/data/dashboard-data";

export default function DashboardPage() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
    rootMargin: "50px 0px",
  });
  const [fallbackVisible, setFallbackVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFallbackVisible(true), 600);
    return () => clearTimeout(t);
  }, []);
  const sectionVisible = inView || fallbackVisible;

  return (
    <div className="min-h-screen bg-dark-bg py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={sectionVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            <span className="text-gradient">Dashboard personnel</span>
          </h1>
          <p className="text-lg text-gray-400">
            Mes projets et mes compétences de BUT MMI
          </p>
        </motion.div>

        <MmiCompetenciesSection />

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <StatCard
            icon={FolderOpen}
            label="Projets réalisés"
            value={stats.projects}
            suffix="+"
            delay={0}
            color="#cfc6a3"
          />
          <StatCard
            icon={Code2}
            label="Technologies maîtrisées"
            value={stats.technologies}
            suffix="+"
            delay={1}
            color="#938a61"
          />
          <StatCard
            icon={Rocket}
            label="Projets actifs"
            value={stats.activeProjects}
            delay={2}
            color="#7f9468"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Projets */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={sectionVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-6">
                <FolderOpen className="text-bordeaux-400" size={20} />
                <h2 className="text-xl font-bold">Projets récents</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {featuredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    title={project.title}
                    type={project.type}
                    stack={project.stack}
                    badge={project.badge as "Fictif" | "Réel"}
                    link={project.link}
                    index={index}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Graphique Répartition Projets */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={sectionVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="text-bordeaux-400" size={20} />
              <h2 className="text-xl font-bold">Répartition des projets</h2>
            </div>
            <ChartProjects data={projectTypes} />
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Compétences */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={sectionVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Code2 className="text-bordeaux-400" size={20} />
              <h2 className="text-xl font-bold">Technologies maîtrisées</h2>
            </div>
            <ul className="grid sm:grid-cols-2 gap-3">
              {topTechnologies.map((name, index) => (
                <SkillBar key={name} name={name} index={index} />
              ))}
            </ul>
          </motion.div>

          {/* Stack Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={sectionVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Layers className="text-bordeaux-400" size={20} />
              <h2 className="text-xl font-bold">Stack utilisée</h2>
            </div>
            <ChartStack data={stackDistribution} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
