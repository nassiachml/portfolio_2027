"use client";

import { m } from "framer-motion";

/**
 * Titre de section, révélé par le bas derrière un masque.
 * C'est le h2 qui est observé : le texte, masqué au départ, ne serait jamais détecté.
 */
export default function HeadingReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <m.h2
      className={`heading -mb-[0.2em] overflow-hidden pb-[0.2em] ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <m.span
        data-reveal
        className="block"
        variants={{ hidden: { y: "115%" }, visible: { y: 0 } }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </m.span>
    </m.h2>
  );
}
