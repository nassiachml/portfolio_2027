"use client";

import { MotionConfig } from "framer-motion";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import Scene from "@/components/scene/Scene";
import { ProjectSheetProvider } from "./ProjectSheet";

/** Cadre commun à l’accueil et aux études de cas. */
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ProjectSheetProvider>
        <div className="pf tone-ivoire relative isolate min-h-screen">
          <Scene />
          <noscript>
            <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
          </noscript>
          <a href="#contenu" className="bouton fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0">
            Aller au contenu
          </a>
          <Navigation />
          <main id="contenu" tabIndex={-1} className="!outline-none">
            {children}
          </main>
          <Footer />
        </div>
      </ProjectSheetProvider>
    </MotionConfig>
  );
}
