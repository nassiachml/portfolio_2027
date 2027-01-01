"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { GraduationCap, ChevronDown, ExternalLink } from "lucide-react";
import { mmiDomains } from "@/data/mmi-competencies-data";
import { getPortfolioProject } from "@/data/portfolio-projects-index";

export default function MmiCompetenciesSection() {
  const [activeDomain, setActiveDomain] = useState(mmiDomains[0].id);
  const [expandedCodes, setExpandedCodes] = useState<Record<string, boolean>>({});

  const currentDomain = mmiDomains.find((d) => d.id === activeDomain) ?? mmiDomains[0];

  // `isOpen` tient compte des deux compétences ouvertes par défaut.
  const toggleCompetency = (code: string, isOpen: boolean) => {
    setExpandedCodes((prev) => ({ ...prev, [code]: !isOpen }));
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="mb-10 relative"
    >
      <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-bordeaux-600/40 via-foret/20 to-kaki/20 blur-sm pointer-events-none" />
      <div className="relative glass-strong rounded-3xl p-6 md:p-8 border border-bordeaux-700/40 shadow-xl shadow-bordeaux-950/30">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bordeaux-900/50 border border-bordeaux-700 text-bordeaux-300 text-xs font-semibold uppercase tracking-wider mb-3">
              <GraduationCap size={14} />
              Compétences BUT MMI · 3e année
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Projets par attendus de formation
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl">
              Correspondance entre mes réalisations et les compétences visées en troisième année.
              Un même projet peut illustrer plusieurs attendus.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 md:max-w-md md:justify-end">
            {mmiDomains.map((domain) => (
              <button
                key={domain.id}
                type="button"
                onClick={() => setActiveDomain(domain.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeDomain === domain.id
                    ? "text-white shadow-lg"
                    : "glass text-gray-300 hover:text-white"
                }`}
                style={
                  activeDomain === domain.id
                    ? { backgroundColor: domain.color, boxShadow: `0 8px 24px ${domain.color}40` }
                    : undefined
                }
              >
                {domain.title}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentDomain.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <p className="text-sm text-gray-400 mb-5 italic border-l-2 pl-3" style={{ borderColor: currentDomain.color }}>
              {currentDomain.subtitle}
            </p>

            <div className="space-y-3">
              {currentDomain.competencies.map((competency, index) => {
                const isOpen = expandedCodes[competency.code] ?? index < 2;
                const projects = competency.projectIds
                  .map((id) => getPortfolioProject(id))
                  .filter(Boolean);

                return (
                  <div
                    key={competency.code}
                    className="rounded-xl border border-white/10 bg-dark-surface/60 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleCompetency(competency.code, isOpen)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start gap-3 p-4 text-left hover:bg-white/5 transition-colors"
                    >
                      <span
                        className="shrink-0 px-2 py-1 rounded-md text-xs font-bold text-white"
                        style={{ backgroundColor: `${currentDomain.color}99` }}
                      >
                        {competency.code}
                      </span>
                      <span className="flex-1 text-sm md:text-base text-gray-200 font-medium pr-2">
                        {competency.label}
                      </span>
                      <span className="shrink-0 text-xs text-gray-500 mt-1">
                        {projects.length} projet{projects.length > 1 ? "s" : ""}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-0 flex flex-wrap gap-2 border-t border-white/5 mx-4 pt-3">
                            {projects.map((project) => {
                              if (!project) return null;
                              const isExternal = project.link.startsWith("http");
                              const className =
                                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs md:text-sm bg-dark-card border border-dark-border text-gray-200 hover:border-bordeaux-600 hover:text-bordeaux-300 transition-colors";

                              return isExternal ? (
                                <a
                                  key={project.id}
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={className}
                                >
                                  {project.title}
                                  <ExternalLink size={12} className="opacity-60" />
                                </a>
                              ) : (
                                <Link key={project.id} href={project.link} className={className}>
                                  {project.title}
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
