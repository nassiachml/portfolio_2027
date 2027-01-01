"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { buildLinks, buildOrbit, buildPoints } from "./geometry";
import { lineFragment, lineVertex, orbitFragment, orbitVertex, pointFragment, pointVertex } from "./shaders";

export interface SceneProps {
  points: number;
  hubs: number;
  maxDpr: number;
  /** false : rendu suspendu (hors écran). */
  running: boolean;
  /** true : une seule image, sans mouvement. */
  still: boolean;
  onReady: () => void;
}

type SystemProps = Omit<SceneProps, "maxDpr" | "running"> & { onTooSlow: () => void };

function System({ points, hubs, still, onReady, onTooSlow }: SystemProps) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const frames = useRef({ count: 0, time: 0, strikes: 0 });
  const { gl, setDpr, invalidate } = useThree();

  const uniforms = useMemo(
    () => ({ uTime: { value: 8 }, uScroll: { value: 0 }, uPixelRatio: { value: 1 } }),
    [],
  );

  const objects = useMemo(() => {
    const shared = { uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    return {
      points: new THREE.Points(buildPoints(points), new THREE.ShaderMaterial({ ...shared, vertexShader: pointVertex, fragmentShader: pointFragment })),
      links: new THREE.LineSegments(buildLinks(hubs), new THREE.ShaderMaterial({ ...shared, vertexShader: lineVertex, fragmentShader: lineFragment })),
      orbits: [1.22, 1.36].map(
        (radius) => new THREE.LineLoop(buildOrbit(radius), new THREE.ShaderMaterial({ ...shared, vertexShader: orbitVertex, fragmentShader: orbitFragment })),
      ),
    };
  }, [points, hubs, uniforms]);

  useEffect(
    () => () => {
      [objects.points, objects.links, ...objects.orbits].forEach((object) => {
        object.geometry.dispose();
        object.material.dispose();
      });
    },
    [objects],
  );

  useEffect(() => {
    if (still) {
      invalidate();
      return;
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [still, invalidate]);

  useFrame((_, rawDelta) => {
    const stats = frames.current;
    if (stats.count++ === 1 || still) onReady();
    uniforms.uPixelRatio.value = gl.getPixelRatio() * (gl.domElement.clientHeight / 640);
    if (still || !group.current) return;

    const delta = Math.min(rawDelta, 0.05);
    uniforms.uTime.value += delta;
    const ease = 1 - Math.exp(-delta * 3);
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    uniforms.uScroll.value += (scroll - uniforms.uScroll.value) * ease;
    const { rotation } = group.current;
    rotation.y += (pointer.current.x * 0.28 - rotation.y) * ease;
    rotation.x += (pointer.current.y * 0.18 + uniforms.uScroll.value * 0.5 - rotation.x) * ease;

    // Mesure par tranches de 45 images : on allège, puis on fige si la machine ne suit pas.
    if (rawDelta < 1) stats.time += rawDelta;
    if (stats.count % 45 === 0) {
      const fps = 45 / stats.time;
      stats.time = 0;
      if (fps < 28) {
        stats.strikes++;
        if (stats.strikes === 1) setDpr(1);
        if (stats.strikes === 3) onTooSlow();
      }
    }
  });

  return (
    <group rotation={[0, 0, 0.32]}>
      <group ref={group}>
        <primitive object={objects.points} />
        <primitive object={objects.links} />
        <primitive object={objects.orbits[0]} rotation={[1.28, 0.25, 0]} />
        <primitive object={objects.orbits[1]} rotation={[1.72, -0.35, 0]} />
      </group>
    </group>
  );
}

export default function SphereScene({ maxDpr, running, still, ...system }: SceneProps) {
  const [frozen, setFrozen] = useState(false);
  const onTooSlow = useCallback(() => setFrozen(true), []);
  return (
    <Canvas
      dpr={[1, maxDpr]}
      camera={{ position: [0, 0, 4.1], fov: 42 }}
      gl={{ alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" }}
      frameloop={still || frozen ? "demand" : running ? "always" : "never"}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <System {...system} still={still} onTooSlow={onTooSlow} />
    </Canvas>
  );
}
