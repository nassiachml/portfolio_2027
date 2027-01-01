"use client";

import { motion } from "framer-motion";

const ease = [0.19, 1, 0.22, 1] as const;

/** Apparition unique d’un bloc à l’entrée dans l’écran. */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

interface TitleProps {
  /** `echo` : seconde couleur du ton. `indent` : ligne décalée sur grand écran. */
  lines: { text: string; echo?: boolean; indent?: boolean }[];
  className?: string;
}

/** Grand titre de section : chaque ligne monte derrière son masque. */
export function Title({ lines, className = "titre" }: TitleProps) {
  return (
    <motion.h2 className={className} initial="cache" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.1 }}>
      {lines.map(({ text, echo, indent }, index) => (
        <span key={text} className={`-mb-[0.14em] block overflow-hidden pb-[0.14em] ${indent ? "md:pl-[1.2em]" : ""}`}>
          <motion.span
            data-reveal
            className={`block ${echo ? "text-t-echo" : ""}`}
            variants={{ cache: { y: "112%" }, visible: { y: 0 } }}
            transition={{ duration: 1, ease }}
          >
            {text}
            {index < lines.length - 1 && " "}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
