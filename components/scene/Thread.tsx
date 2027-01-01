"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useState } from "react";
import type { SceneProps } from "./ThreadScene";

const ThreadScene = dynamic(() => import("./ThreadScene"), { ssr: false });

type Quality = Pick<SceneProps, "count" | "maxDpr" | "still">;

/** Choisit un niveau de rendu, ou null : la page reste complète sans la scène. */
function detectQuality(): Quality | null {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (device.connection?.saveData) return null;
  const context = document.createElement("canvas").getContext("webgl2");
  if (!context) return null;
  context.getExtension("WEBGL_lose_context")?.loseContext();
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const modest = window.innerWidth < 768 || (device.hardwareConcurrency ?? 8) <= 4 || (device.deviceMemory ?? 8) <= 4;
  return modest ? { count: 1300, maxDpr: 1.5, still } : { count: 3200, maxDpr: 1.75, still };
}

/** Une erreur WebGL retire la scène sans toucher au reste. */
class SceneBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Le fil : une même matière de particules qui accompagne la lecture,
 * de l'accueil au parcours, puis au contact.
 */
export default function Thread() {
  const [quality, setQuality] = useState<Quality | null>(null);
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(true);
  const onReady = useCallback(() => setReady(true), []);

  // Téléchargée une fois la page chargée. Sur mobile, au premier geste ou après 4 s.
  useEffect(() => {
    const gestures = ["pointerdown", "touchstart", "scroll", "keydown"] as const;
    let idle = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let started = false;
    const start = () => document.fonts.ready.then(() => setQuality(detectQuality()));
    const whenIdle = () => {
      if (started) return;
      started = true;
      clearTimeout(timer);
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(start, { timeout: 2500 });
      else timer = setTimeout(start, 400);
    };
    const onLoad = () => {
      if (!window.matchMedia("(max-width: 767px)").matches) return whenIdle();
      gestures.forEach((name) => window.addEventListener(name, whenIdle, { once: true, passive: true }));
      timer = setTimeout(whenIdle, 4000);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      gestures.forEach((name) => window.removeEventListener(name, whenIdle));
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)));
      setRunning(visible.size > 0);
    });
    ["accueil", "a-propos", "contact"].forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden
      data-scene={ready ? "webgl" : "off"}
      className={`pointer-events-none fixed inset-x-0 top-0 z-10 h-lvh transition-opacity duration-700 ${ready && running ? "opacity-100" : "opacity-0"}`}
    >
      {quality && (
        <SceneBoundary>
          <ThreadScene {...quality} running={running} onReady={onReady} />
        </SceneBoundary>
      )}
    </div>
  );
}
