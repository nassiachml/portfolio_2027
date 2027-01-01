import { LineSegments, PerspectiveCamera, Points, Scene, ShaderMaterial, Vector2, Vector4, WebGLRenderer } from "three";
import { buildLines, buildParticles, SHAPES, type ShapeName } from "./shapes";

/** Forme prise par les particules devant le titre de chaque section. Ailleurs, elles flottent librement. */
const SECTION_SHAPES: Record<string, ShapeName> = {
  hero: "orbits",
  "etudes-de-cas": "page",
  applications: "layers",
  experimentations: "knot",
  creations: "globe",
  index: "orbits",
  about: "words",
  experience: "knot",
  education: "layers",
  skills: "globe",
  contact: "horizon",
};
/**
 * Place de la forme sur grand écran, quand celle par défaut gênerait la lecture :
 * x (part de la largeur, depuis le centre), y (part de la hauteur, depuis le haut de la section), échelle.
 */
const SPOTS: Record<string, [x: number, y: number, scale: number]> = {
  "": [0.26, 0.13, 0.48], // en-tête des études de cas
  index: [0.27, 0.27, 0.62],
  experience: [-0.3, 0.84, 0.42],
  education: [0.27, 0.2, 0.5],
  skills: [0.27, 0.21, 0.5],
  contact: [0, 0.27, 1],
};
const MAX_BANDS = 10;
const COUNT = SHAPES.length;

const ground = /* glsl */ `
  uniform float uHeight;
  uniform vec2 uBands[${MAX_BANDS}];
  // 1 sur un fond sombre, 0 sur un fond clair.
  float groundTone() {
    float y = uHeight - gl_FragCoord.y;
    for (int i = 0; i < ${MAX_BANDS}; i++) if (y >= uBands[i].x && y < uBands[i].y) return 1.0;
    return 0.0;
  }
`;
const place = /* glsl */ `
  // at : x, y, échelle, rotation
  vec3 place(vec3 p, vec4 at, float tilt) {
    float c = cos(at.w), s = sin(at.w);
    p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
    float ct = cos(tilt), st = sin(tilt);
    p = vec3(p.x, p.y * ct - p.z * st, p.y * st + p.z * ct);
    return p * at.z + vec3(at.xy, 0.0);
  }
`;
const pointVertex = /* glsl */ `
  ${SHAPES.map((name) => `attribute vec3 ${name};`).join("\n")}
  attribute float aSeed;
  uniform float uTime, uIntro, uPixel, uScroll, uAspect;
  uniform vec2 uPointer, uSpan;
  uniform float uWeight[${COUNT}];
  uniform vec4 uPlace[${COUNT}];
  uniform float uTilt[${COUNT}];
  varying float vSeed, vDepth, vForm;
  ${place}
  void main() {
    vSeed = aSeed;
    vec3 drift = vec3(sin(aSeed * 91.0 + uTime * 0.5), cos(aSeed * 57.0 - uTime * 0.4), sin(aSeed * 33.0 + uTime * 0.3));
    // Champ libre : il défile avec la page, plus vite au premier plan.
    vec3 p = position * vec3(uSpan, 1.0);
    p.y = mod(p.y + uScroll * (0.35 + 0.16 * position.z) + uTime * 0.03 * (0.4 + aSeed) + uSpan.y, 2.0 * uSpan.y) - uSpan.y;
    p += drift * 0.1;
    float form = 0.0;
    vec3 target;
    float w;
    ${SHAPES.map(
      (name, i) => `
    // Chaque point part à son tour : la forme se défait et se recompose.
    w = smoothstep(0.0, 1.0, clamp(uWeight[${i}] * 1.7 - aSeed * 0.7, 0.0, 1.0));
    if (w > 0.0) {
      target = place(${name}, uPlace[${i}], uTilt[${i}]) + drift * 0.012;
      p = mix(p, target, w);
      form = max(form, w);
    }`,
    ).join("")}
    // Une partie des points reste libre, pour garder la profondeur partout.
    vForm = form;
    p += drift * (1.0 - uIntro) * 2.0;
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    view.xy += uPointer * (0.05 + aSeed * 0.08);
    vDepth = smoothstep(-8.0, -4.4, view.z);
    gl_Position = projectionMatrix * view;
    // Le pointeur écarte doucement les particules.
    vec2 away = (gl_Position.xy / gl_Position.w - uPointer) * vec2(uAspect, 1.0);
    gl_Position.xy += normalize(away + 0.0001) * exp(-dot(away, away) * 22.0) * 0.09 * gl_Position.w / vec2(uAspect, 1.0);
    gl_PointSize = max(mix(1.6, 4.2, vDepth) * mix(0.65, 1.6, aSeed * aSeed * aSeed), 1.3) * uPixel;
  }
`;
const pointFragment = /* glsl */ `
  ${ground}
  uniform float uTime, uField, uForm;
  varying float vSeed, vDepth, vForm;
  const vec3 BORDEAUX = vec3(0.231, 0.125, 0.153);
  const vec3 FORET = vec3(0.302, 0.353, 0.247);
  const vec3 KAKI = vec3(0.576, 0.541, 0.380);
  const vec3 IVOIRE = vec3(0.957, 0.945, 0.918);
  void main() {
    float disc = smoothstep(0.5, 0.32, length(gl_PointCoord - 0.5));
    float pick = fract(vSeed * 7.13);
    vec3 ink = pick < 0.5 ? BORDEAUX : (pick < 0.8 ? FORET : KAKI);
    vec3 glow = pick < 0.62 ? IVOIRE : KAKI;
    float shimmer = 0.78 + 0.22 * sin(uTime * (0.5 + vSeed) + vSeed * 50.0);
    float alpha = disc * shimmer * mix(0.35, 0.95, vDepth) * mix(uField, uForm, vForm);
    gl_FragColor = vec4(mix(ink, glow, groundTone()), alpha);
  }
`;
const lineVertex = /* glsl */ `
  uniform vec4 uAt;
  uniform float uLean;
  ${place}
  void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(place(position, uAt, uLean), 1.0); }
`;
const lineFragment = /* glsl */ `
  uniform float uStrength;
  void main() { gl_FragColor = vec4(0.576, 0.541, 0.380, uStrength); }
`;

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

/** Démarre la scène et renvoie de quoi l'arrêter. */
export function startScene(canvas: HTMLCanvasElement) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const modest = window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;
  const count = modest ? 1700 : 4200;
  let dpr = Math.min(window.devicePixelRatio || 1, modest ? 1.5 : 1.75);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
  const camera = new PerspectiveCamera(40, 1, 0.1, 30);
  camera.position.z = 6;
  const scene = new Scene();
  const shared = { transparent: true, depthWrite: false, depthTest: false };

  const weights = SHAPES.map(() => 0);
  const places = SHAPES.map(() => new Vector4(0, 0, 1, 0));
  const tilts = SHAPES.map(() => 0);
  const bands = Array.from({ length: MAX_BANDS }, () => new Vector2(-1, -1));
  const uniforms = {
    uTime: { value: 0 }, uIntro: { value: still ? 1 : 0 }, uPixel: { value: 1 }, uScroll: { value: 0 }, uAspect: { value: 1 }, uField: { value: 0.5 }, uForm: { value: 0.85 },
    uPointer: { value: new Vector2() }, uSpan: { value: new Vector2(4, 2.6) }, uHeight: { value: 1 }, uBands: { value: bands },
    uWeight: { value: weights }, uPlace: { value: places }, uTilt: { value: tilts },
  };
  const font = getComputedStyle(document.documentElement).getPropertyValue("--font-display") || "sans-serif";
  const points = new Points(buildParticles(count, font), new ShaderMaterial({ ...shared, uniforms, vertexShader: pointVertex, fragmentShader: pointFragment }));
  const lines = (["orbits", "layers"] as const).map((name) => {
    const index = SHAPES.indexOf(name);
    const material = new ShaderMaterial({
      ...shared,
      uniforms: { uAt: { value: places[index] }, uLean: { value: 0 }, uStrength: { value: 0 } },
      vertexShader: lineVertex,
      fragmentShader: lineFragment,
    });
    return { index, strength: name === "layers" ? 0.45 : 0.32, object: new LineSegments(buildLines(name), material) };
  });
  [points, ...lines.map(({ object }) => object)].forEach((object) => {
    object.frustumCulled = false;
    scene.add(object);
  });

  const root = canvas.parentElement!;
  const darks = [...root.querySelectorAll<HTMLElement>(".bande:is(.tone-vin, .tone-foret, .tone-encre)")].slice(0, MAX_BANDS);
  const anchors = [...root.querySelectorAll<HTMLElement>("section[id], [data-forme]")]
    .map((element) => ({ element, shape: SHAPES.indexOf((element.dataset.forme as ShapeName) ?? SECTION_SHAPES[element.id]) }))
    .filter(({ shape }) => shape >= 0);

  let width = 1;
  let height = 1;
  let ratio = 1;
  const resize = () => {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    ratio = dpr;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    uniforms.uAspect.value = camera.aspect;
    uniforms.uSpan.value.set(Math.max(2.5 * camera.aspect, 1.6), 2.9);
    uniforms.uHeight.value = height * ratio;
    uniforms.uPixel.value = ratio * (width < 1024 ? 0.85 : Math.max(height / 900, 0.9));
    uniforms.uField.value = width < 768 ? 0.38 : 0.5;
    uniforms.uForm.value = width < 768 ? 0.65 : 0.85;
  };

  const unitsHigh = 2 * 6 * Math.tan((20 * Math.PI) / 180);
  const pointer = { x: 0, y: 0 };
  const targets = SHAPES.map(() => 0);

  const draw = (delta: number) => {
    const follow = still ? 1 : 1 - Math.exp(-delta * 4);
    const wide = width >= 1024;
    bands.forEach((band, i) => {
      const box = darks[i]?.getBoundingClientRect();
      if (box) band.set(box.top * ratio, box.bottom * ratio);
    });

    // Une section se compose quand son titre approche du centre, puis se disperse.
    const time = uniforms.uTime.value;
    targets.fill(0);
    let best = { weight: 0, shape: -1, center: 0, id: "" };
    anchors.forEach(({ element, shape }) => {
      const center = element.getBoundingClientRect().top + height * (wide ? (SPOTS[element.id]?.[1] ?? 0.4) : element.id === "hero" ? 0.2 : 0.11);
      const weight = clamp((0.8 - Math.abs(center / height - 0.5)) / 0.4);
      if (weight > best.weight) best = { weight, shape, center, id: element.id };
    });
    if (best.shape >= 0) {
      const name = SHAPES[best.shape];
      targets[best.shape] = best.weight;
      const unitsWide = unitsHigh * camera.aspect;
      const spot = wide ? SPOTS[best.id] : undefined;
      const scale = name === "horizon" ? Math.max(unitsWide / 7.4, 0.42) : (spot?.[2] ?? (wide ? 0.95 : name === "orbits" ? 0.4 : 0.31));
      const x = name === "horizon" ? 0 : unitsWide * (spot?.[0] ?? (!wide ? 0.27 : name === "orbits" ? 0.16 : 0.25));
      places[best.shape].set(x, (0.5 - best.center / height) * unitsHigh, scale, places[best.shape].w);
    }
    SHAPES.forEach((name, i) => {
      weights[i] += (targets[i] - weights[i]) * follow;
      if (weights[i] < 0.001) weights[i] = 0;
      const turns = name === "layers" || name === "globe" || name === "knot";
      places[i].w = turns ? 0.7 + time * 0.16 : name === "horizon" ? 0 : Math.sin(time * 0.25) * 0.22;
      tilts[i] = name === "layers" ? 0.42 : name === "globe" ? 0.3 : 0;
    });
    lines.forEach(({ index, strength, object }) => {
      const material = object.material as ShaderMaterial;
      material.uniforms.uLean.value = tilts[index];
      material.uniforms.uStrength.value = weights[index] ** 3 * strength * uniforms.uIntro.value;
      object.visible = weights[index] > 0.05;
    });

    uniforms.uScroll.value = (window.scrollY / height) * unitsHigh;
    uniforms.uPointer.value.x += (pointer.x - uniforms.uPointer.value.x) * follow;
    uniforms.uPointer.value.y += (pointer.y - uniforms.uPointer.value.y) * follow;
    renderer.render(scene, camera);
  };

  // Trop lent : définition réduite, puis moins de particules.
  let frame = 0;
  let last = 0;
  let frames = 0;
  let elapsed = 0;
  let strikes = 0;
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const raw = last ? (now - last) / 1000 : 0.016;
    last = now;
    const delta = Math.min(raw, 0.05);
    uniforms.uTime.value += delta;
    uniforms.uIntro.value += (1 - uniforms.uIntro.value) * (1 - Math.exp(-delta * 1.6));
    draw(delta);
    if (raw > 1) return;
    elapsed += raw;
    if (++frames % 60) return;
    if (60 / elapsed < 30 && strikes < 2) {
      if (++strikes === 1) {
        dpr = 1;
        resize();
      } else points.geometry.setDrawRange(0, Math.round(count / 2));
    }
    elapsed = 0;
  };
  const once = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => draw(1));
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
  };
  // Le navigateur peut reprendre la carte graphique (veille, onglets nombreux) : la scène repart ensuite.
  const onLost = (event: Event) => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    canvas.dataset.pret = "";
  };
  const onRestored = () => {
    last = 0;
    if (still) once();
    else frame = requestAnimationFrame(loop);
    canvas.dataset.pret = "oui";
  };

  const observer = new ResizeObserver(() => {
    resize();
    if (still) once();
  });
  observer.observe(canvas);
  resize();
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);
  if (still) {
    once();
    window.addEventListener("scroll", once, { passive: true });
  } else {
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(loop);
  }
  canvas.dataset.pret = "oui";

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("scroll", once);
    window.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("webglcontextlost", onLost);
    canvas.removeEventListener("webglcontextrestored", onRestored);
    [points, ...lines.map(({ object }) => object)].forEach((object) => {
      object.geometry.dispose();
      (object.material as ShaderMaterial).dispose();
    });
    renderer.dispose();
  };
}
