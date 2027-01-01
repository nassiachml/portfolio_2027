"use client";

import { useEffect, useRef } from "react";

/**
 * Particules 3D de tout le portfolio, entre les fonds de section (.bande) et les textes.
 * Le rendu est dans render.ts, chargé après la page. Sans WebGL, le site reste complet.
 */
export default function Scene() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    const start = async () => {
      try {
        const [{ startScene }] = await Promise.all([import("./render"), document.fonts.ready]);
        if (!cancelled && canvas.current) stop = startScene(canvas.current);
      } catch {
        // WebGL indisponible : pas de scène.
      }
    };
    const timer = setTimeout(start, 150);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      stop?.();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden className="scene" />;
}
