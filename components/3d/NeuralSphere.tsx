"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/assets";
import type { SceneProps } from "./SphereScene";

const SphereScene = dynamic(() => import("./SphereScene"), { ssr: false });

type Quality = Pick<SceneProps, "points" | "hubs" | "maxDpr" | "still">;

/** Choisit un niveau de rendu, ou null pour garder l'image statique. */
function detectQuality(): Quality | null {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (device.connection?.saveData) return null;
  const probe = document.createElement("canvas");
  const context = probe.getContext("webgl2");
  if (!context) return null;
  context.getExtension("WEBGL_lose_context")?.loseContext();

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const modest = window.innerWidth < 768 || (device.hardwareConcurrency ?? 8) <= 4 || (device.deviceMemory ?? 8) <= 4;
  return modest ? { points: 800, hubs: 130, maxDpr: 1.5, still } : { points: 2200, hubs: 260, maxDpr: 1.75, still };
}

/** Toute erreur WebGL laisse l'image statique en place. */
class SceneBoundary extends Component<{ children: React.ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function NeuralSphere({ className = "" }: { className?: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [quality, setQuality] = useState<Quality | null>(null);
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(true);
  const onReady = useCallback(() => setReady(true), []);
  const onError = useCallback(() => setReady(false), []);

  // La 3D n'est téléchargée qu'une fois la page chargée et le navigateur disponible.
  // Sur mobile, elle attend en plus le premier geste (ou 4 s) pour ne pas gêner la lecture.
  useEffect(() => {
    const gestures = ["pointerdown", "touchstart", "scroll", "keydown"] as const;
    let idle = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let started = false;
    const start = () => setQuality(detectQuality());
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
    if (!container.current) return;
    const observer = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} aria-hidden data-scene={ready ? "webgl" : "static"} className={`pointer-events-none ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/generated/sphere.svg")}
        alt=""
        width={500}
        height={500}
        className={`absolute inset-[9%] h-[82%] w-[82%] transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-80"}`}
      />
      {quality && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <SceneBoundary onError={onError}>
            <SphereScene {...quality} running={running} onReady={onReady} />
          </SceneBoundary>
        </div>
      )}
    </div>
  );
}
