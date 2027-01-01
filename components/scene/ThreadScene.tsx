"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { lineFragment, lineVertex, pointFragment, pointVertex } from "./shaders";
import { buildLines, buildParticles } from "./shapes";

export interface SceneProps {
  count: number;
  maxDpr: number;
  /** false : aucune zone visible, rendu suspendu. */
  running: boolean;
  /** true : animations réduites, la forme change sans transition. */
  still: boolean;
  onReady: () => void;
}

/** Placement de chaque forme : x, y, échelle. Sur écran large, à droite du texte. */
const WIDE = [[1.4, 0.2, 1], [1.5, 0, 0.98], [1.5, 0, 0.98], [1.6, 0, 0.92], [0.2, -0.05, 1]];
const NARROW = [[0.25, 0.45, 0.72], [0, 0.95, 0.5], [0, 0.95, 0.5], [0, 0.95, 0.52], [0, 1, 0.6]];

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

function Thread({ count, still, onReady, onTooSlow, frozen }: Omit<SceneProps, "maxDpr" | "running"> & { frozen: boolean; onTooSlow: () => void }) {
  const placement = useRef<THREE.Group>(null);
  const turning = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const stats = useRef({ frames: 0, time: 0, strikes: 0 });
  const { gl, size, viewport, setDpr, invalidate } = useThree();
  const passive = still || frozen;

  const zones = useMemo(
    () => ({
      hero: document.getElementById("accueil"),
      story: document.getElementById("a-propos"),
      steps: [...document.querySelectorAll<HTMLElement>("[data-step]")],
      end: document.getElementById("contact"),
    }),
    [],
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 }, uShape: { value: 0 }, uIntro: { value: still ? 1 : 0 }, uPixel: { value: 1 }, uOpacity: { value: 1 },
      uPointer: { value: new THREE.Vector2() }, uHeight: { value: 1 }, uLight: { value: new THREE.Vector2() }, uDark: { value: new THREE.Vector2() },
    }),
    [still],
  );

  const objects = useMemo(() => {
    const font = getComputedStyle(document.documentElement).getPropertyValue("--font-display") || "sans-serif";
    const shared = { transparent: true, depthWrite: false, depthTest: false };
    const line = (kind: "constellation" | "layers") =>
      new THREE.LineSegments(
        buildLines(kind),
        new THREE.ShaderMaterial({ ...shared, uniforms: { ...uniforms, uStrength: { value: 0 } }, vertexShader: lineVertex, fragmentShader: lineFragment }),
      );
    const points = new THREE.Points(
      buildParticles(count, font),
      new THREE.ShaderMaterial({ ...shared, uniforms, vertexShader: pointVertex, fragmentShader: pointFragment }),
    );
    points.frustumCulled = false;
    return { points, constellation: line("constellation"), layers: line("layers") };
  }, [count, uniforms]);

  useEffect(
    () => () =>
      Object.values(objects).forEach((object) => {
        object.geometry.dispose();
        object.material.dispose();
      }),
    [objects],
  );

  useEffect(() => {
    if (passive) {
      const onScroll = () => invalidate();
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [passive, invalidate]);

  useFrame((_, rawDelta) => {
    const state = stats.current;
    if (++state.frames === 2 || passive) onReady();
    const { hero, story, steps, end } = zones;
    if (!hero || !story || !end || !placement.current || !turning.current) return;

    const delta = Math.min(rawDelta, 0.05);
    const follow = passive ? 1 : 1 - Math.exp(-delta * 4.5);
    const ratio = gl.getPixelRatio();
    const view = size.height;

    // Zones claires et sombres, lues dans la page.
    const [heroBox, storyBox, endBox] = [hero, story, end].map((element) => element.getBoundingClientRect());
    const ending = endBox.top < view;
    const dark = ending ? endBox : storyBox;
    uniforms.uHeight.value = gl.domElement.height;
    uniforms.uLight.value.set(heroBox.top * ratio, heroBox.bottom * ratio);
    uniforms.uDark.value.set(dark.top * ratio, dark.bottom * ratio);

    // Forme : 0 accueil, 1 à 3 étapes du parcours, 4 contact.
    let target = 4;
    if (!ending) {
      target = steps.reduce((sum, step) => {
        const entering = 1 - step.getBoundingClientRect().top / view;
        return sum + clamp((entering - 0.25) / 0.65);
      }, 0);
    }
    if (still) target = Math.round(target);
    const jump = Math.abs(target - uniforms.uShape.value) > 1.5;
    uniforms.uShape.value += (target - uniforms.uShape.value) * (jump ? 1 : follow);

    const shape = uniforms.uShape.value;
    const places = size.width < 1024 ? NARROW : WIDE;
    const from = Math.min(Math.floor(shape), 4);
    const [a, b, t] = [places[from], places[Math.min(from + 1, 4)], shape - from];
    const [x, height, scale] = a.map((value, i) => value + (b[i] - value) * t);
    // Sur mobile, la forme défile avec son étape et laisse le texte libre. Le tracé final aussi, partout.
    const anchors = [heroBox.top, ...steps.map((step) => step.getBoundingClientRect().top), endBox.top];
    const shift = (index: number) => (size.width < 1024 || index === 4 ? (-Math.min(anchors[index], 0) / view) * viewport.height : 0);
    const y = height + shift(from) + (shift(Math.min(from + 1, 4)) - shift(from)) * t;
    const fit = size.width < 1024 ? 1 : Math.min(size.width / size.height / 1.6, 1.15);
    placement.current.position.set(x * fit, y, 0);
    placement.current.scale.setScalar(scale * Math.min(fit, 1));

    if (!passive) {
      uniforms.uTime.value += delta;
      uniforms.uIntro.value += (1 - uniforms.uIntro.value) * (1 - Math.exp(-delta * 1.6));
    } else uniforms.uIntro.value = 1;
    uniforms.uPointer.value.x += (pointer.current.x - uniforms.uPointer.value.x) * follow;
    uniforms.uPointer.value.y += (pointer.current.y - uniforms.uPointer.value.y) * follow;
    uniforms.uPixel.value = ratio * (size.width < 1024 ? 0.85 : Math.max(view / 900, 0.9));

    // Seules l'accueil et les couches tournent : les mots et la page restent lisibles.
    const near = (index: number) => clamp(1 - Math.abs(shape - index) * 1.6);
    const time = uniforms.uTime.value;
    turning.current.rotation.set(near(3) * 0.42, near(0) * Math.sin(time * 0.1) * 0.25 + near(3) * (0.7 + time * 0.09), 0);
    objects.constellation.material.uniforms.uStrength.value = near(0) * 0.32 * uniforms.uIntro.value;
    objects.layers.material.uniforms.uStrength.value = near(3) * 0.4;
    objects.constellation.visible = near(0) > 0;
    objects.layers.visible = near(3) > 0;

    // Trop lent : définition réduite, puis rendu uniquement pendant le défilement.
    if (passive || rawDelta > 1) return;
    state.time += rawDelta;
    if (state.frames % 45 === 0) {
      if (45 / state.time < 28 && ++state.strikes) {
        if (state.strikes === 1) setDpr(1);
        if (state.strikes === 3) onTooSlow();
      }
      state.time = 0;
    }
  });

  return (
    <group ref={placement}>
      <group ref={turning}>
        <primitive object={objects.constellation} />
        <primitive object={objects.layers} />
        <primitive object={objects.points} />
      </group>
    </group>
  );
}

export default function ThreadScene({ maxDpr, running, still, ...rest }: SceneProps) {
  const [frozen, setFrozen] = useState(false);
  return (
    <Canvas
      dpr={[1, maxDpr]}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" }}
      frameloop={!running ? "never" : still || frozen ? "demand" : "always"}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <Thread {...rest} still={still} frozen={frozen} onTooSlow={() => setFrozen(true)} />
    </Canvas>
  );
}
