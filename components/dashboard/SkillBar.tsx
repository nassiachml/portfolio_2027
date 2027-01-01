"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface SkillBarProps {
  name: string;
  index: number;
}

/** Une technologie, sans niveau chiffré. */
export default function SkillBar({ name, index }: SkillBarProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="rounded-lg border border-dark-border bg-dark-surface px-4 py-3 text-sm font-semibold text-gray-200"
    >
      {name}
    </motion.li>
  );
}
