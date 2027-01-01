"use client";

import { m } from "framer-motion";

interface Props {
  /** Première voix, puis son écho dans la seconde couleur du ton. */
  lines: { text: string; echo?: boolean; indent?: boolean }[];
  as?: "h2" | "h3";
  className?: string;
}

/** Grand titre : chaque ligne monte derrière son masque. C'est le titre, non masqué, qui est observé. */
export default function Title({ lines, as = "h2", className = "display" }: Props) {
  const Tag = as === "h2" ? m.h2 : m.h3;
  return (
    <Tag className={className} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.11 }}>
      {lines.map(({ text, echo, indent }, index) => (
        <span key={text} className={`line-mask ${indent ? "md:pl-[1.4em]" : ""}`}>
          <m.span
            data-reveal
            className={`block ${echo ? "text-echo" : ""}`}
            variants={{ hidden: { y: "112%", rotate: 2 }, visible: { y: 0, rotate: 0 } }}
            transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
          >
            {text}
            {index < lines.length - 1 && " "}
          </m.span>
        </span>
      ))}
    </Tag>
  );
}
