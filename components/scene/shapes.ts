import { BufferAttribute, BufferGeometry } from "three";

type Point = [number, number, number];
type Segment = [Point, Point];

/** Générateur déterministe : la scène est identique à chaque visite. */
function randomiser(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

/** Répartit des points le long de segments, en proportion de leur longueur. */
function along(segments: Segment[], count: number, next: () => number, jitter = 0.008): Point[] {
  const lengths = segments.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]));
  const total = lengths.reduce((sum, value) => sum + value, 0);
  return Array.from({ length: count }, () => {
    let distance = next() * total;
    let index = 0;
    while (index < segments.length - 1 && distance > lengths[index]) distance -= lengths[index++];
    const [a, b] = segments[index];
    const t = Math.min(distance / lengths[index], 1);
    return a.map((value, axis) => value + (b[axis] - value) * t + (next() - 0.5) * jitter) as Point;
  });
}

const rectangle = (x: number, y: number, w: number, h: number, z = 0): Segment[] => {
  const corners: Point[] = [[x, y, z], [x + w, y, z], [x + w, y - h, z], [x, y - h, z]];
  return corners.map((corner, i) => [corner, corners[(i + 1) % 4]]);
};

/** Accueil : orbites inclinées et points libres. */
function orbits(count: number, next: () => number): Point[] {
  const rings = [0.95, 1.35, 1.62, 2.15, 2.75];
  return Array.from({ length: count }, (_, i) => {
    if (i % 5 === 0) return [-1.4 + next() * 4.4, (next() - 0.5) * 4, (next() - 0.5) * 2.4];
    const ring = Math.floor(next() * rings.length);
    const angle = next() * Math.PI * 2;
    const radius = rings[ring] + (next() - 0.5) * 0.02;
    const tilt = 1.12 + ring * 0.07;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    return [x * 0.96 - y * Math.cos(tilt) * 0.28, y * Math.cos(tilt) + x * 0.3, y * Math.sin(tilt)];
  });
}

/** Les langues : deux mots dessinés avec la police du site, puis échantillonnés. */
function words(count: number, next: () => number, font: string): Point[] {
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 460;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return orbits(count, next);
  context.fillStyle = "#000";
  context.font = `600 215px ${font}`;
  context.fillText("hello", 20, 190);
  context.font = `600 168px ${font}`;
  context.fillText("bonjour", 60, 390);
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const filled: [number, number][] = [];
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) if (data[(y * canvas.width + x) * 4 + 3] > 128) filled.push([x, y]);
  }
  if (!filled.length) return orbits(count, next);
  return Array.from({ length: count }, () => {
    const [x, y] = filled[Math.floor(next() * filled.length)];
    return [(x - 360) / 215, (230 - y) / 215, (next() - 0.5) * 0.12];
  });
}

/** Le web : le squelette d'une page. */
function page(count: number, next: () => number): Point[] {
  const segments: Segment[] = [
    ...rectangle(-1.55, 1.1, 3.1, 2.2),
    [[-1.55, 0.88, 0], [1.55, 0.88, 0]],
    ...[-1.44, -1.34, -1.24].map((x): Segment => [[x, 0.99, 0], [x + 0.035, 0.99, 0]]),
    [[0.6, 0.99, 0], [1.4, 0.99, 0]],
    // Titre, texte, bouton
    ...[0.62, 0.45].map((y, i): Segment => [[-1.35, y, 0.1], [-0.2 - i * 0.3, y, 0.1]]),
    ...[0.24, 0.16].map((y, i): Segment => [[-1.35, y, 0.1], [-0.45 - i * 0.2, y, 0.1]]),
    ...rectangle(-1.35, 0.02, 0.46, 0.14, 0.16),
    // Image
    ...rectangle(0.15, 0.7, 1.22, 0.86, 0.22),
    [[0.15, -0.16, 0.22], [0.62, 0.34, 0.22]],
    [[0.62, 0.34, 0.22], [0.86, 0.06, 0.22]],
    [[0.86, 0.06, 0.22], [1.06, 0.26, 0.22]],
    [[1.06, 0.26, 0.22], [1.37, -0.02, 0.22]],
    // Trois colonnes
    ...[-1.35, -0.42, 0.51].flatMap((x): Segment[] => [
      ...rectangle(x, -0.34, 0.86, 0.4, 0.12),
      [[x, -0.84, 0.12], [x + 0.7, -0.84, 0.12]],
      [[x, -0.93, 0.12], [x + 0.5, -0.93, 0.12]],
    ]),
  ];
  // Légère rotation, pour donner de la profondeur.
  return along(segments, count, next).map(([x, y, z]) => {
    const [c, s] = [Math.cos(-0.42), Math.sin(-0.42)];
    return [x * c + z * s, y + x * 0.05, -x * s + z * c];
  });
}

const LEVELS = [0.95, 0, -0.95];
const STEPS = [-1, -0.5, 0, 0.5, 1];

/** L'ingénierie : trois couches (interface, logique, données) reliées entre elles. */
function layerSegments(): { grid: Segment[]; links: Segment[] } {
  const grid = LEVELS.flatMap((y) => STEPS.flatMap((v): Segment[] => [[[-1, y, v], [1, y, v]], [[v, y, -1], [v, y, 1]]]));
  const links: Segment[] = [[-1, -1], [1, 1], [0, 0], [-0.5, 0.5], [0.5, -0.5], [1, -1], [-1, 1]].map(([x, z]) => [[x, LEVELS[0], z], [x, LEVELS[2], z]]);
  return { grid, links };
}
function layers(count: number, next: () => number): Point[] {
  const { grid, links } = layerSegments();
  const nodes = LEVELS.flatMap((y) => STEPS.flatMap((x) => STEPS.map((z): Point => [x, y, z])));
  const lines = along([...grid, ...links, ...links], count, next, 0.006);
  return lines.map((point, i) => {
    if (i % 3) return point;
    const node = nodes[Math.floor(next() * nodes.length)];
    return node.map((value) => value + (next() - 0.5) * 0.06) as Point;
  });
}

/** La suite : un tracé qui monte vers la droite et se précise. */
function horizon(count: number, next: () => number): Point[] {
  return Array.from({ length: count }, () => {
    const t = Math.pow(next(), 0.8);
    const spread = Math.pow(1 - t, 1.6) * 1.1 + 0.02;
    return [-3.6 + t * 7.2, -1.1 + Math.pow(t, 5) * 2.9 + Math.sin(t * 7) * 0.06 + (next() - 0.5) * spread, (next() - 0.5) * (0.3 + spread)];
  });
}

export function buildParticles(count: number, font: string) {
  const next = randomiser(11);
  const shapes = [orbits(count, next), words(count, next, font), page(count, next), layers(count, next), horizon(count, next)];
  const geometry = new BufferGeometry();
  shapes.forEach((shape, i) => geometry.setAttribute(i ? `p${i}` : "position", new BufferAttribute(new Float32Array(shape.flat()), 3)));
  geometry.setAttribute("aSeed", new BufferAttribute(Float32Array.from({ length: count }, next), 1));
  return geometry;
}

/** Traits fins : constellation de l'accueil (à droite du titre), et armature des couches. */
export function buildLines(kind: "constellation" | "layers") {
  let segments: Segment[];
  if (kind === "layers") {
    const { grid, links } = layerSegments();
    segments = [...grid, ...links];
  } else {
    const next = randomiser(5);
    const stars = Array.from({ length: 24 }, (): Point => [-0.3 + next() * 2.9, (next() - 0.5) * 3.6, (next() - 0.5) * 1.6]);
    segments = stars.flatMap((a, i) => stars.slice(i + 1).filter((b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.95).map((b): Segment => [a, b]));
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(segments.flat(2)), 3));
  return geometry;
}
