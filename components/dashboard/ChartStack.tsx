"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface ChartStackProps {
  data: { name: string; items: string[] }[];
}

/** Outils regroupés par domaine. */
export default function ChartStack({ data }: ChartStackProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <dl ref={ref} className="divide-y divide-dark-border">
      {data.map(({ name, items }, index) => (
        <motion.div
          key={name}
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="grid grid-cols-[6.5rem_1fr] gap-4 py-4"
        >
          <dt className="text-sm text-gray-400">{name}</dt>
          <dd className="text-sm font-semibold text-gray-200">{items.join(", ")}</dd>
        </motion.div>
      ))}
    </dl>
  );
}
