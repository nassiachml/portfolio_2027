"use client";

import { m, useScroll } from "framer-motion";
import { useRef } from "react";

/** Trait vertical de la ligne de temps, qui se remplit au défilement. */
export default function TimelineProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  return (
    <div ref={ref} aria-hidden className="absolute bottom-6 left-[0.8125rem] top-4 w-px bg-line">
      <m.div className="h-full w-full origin-top bg-cyan" style={{ scaleY: scrollYProgress }} />
    </div>
  );
}
