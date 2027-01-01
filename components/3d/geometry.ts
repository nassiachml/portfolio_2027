import { BufferAttribute, BufferGeometry } from "three";

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/** Générateur pseudo-aléatoire déterministe : la sphère est identique à chaque visite. */
function random(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

/** Spirale de Fibonacci : répartition régulière sur la sphère. */
function onSphere(index: number, count: number): [number, number, number] {
  const y = 1 - ((index + 0.5) / count) * 2;
  const radius = Math.sqrt(1 - y * y);
  const angle = index * GOLDEN_ANGLE;
  return [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
}

export function buildPoints(count: number) {
  const next = random(7);
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const drifting = next() < 0.09;
    const radius = drifting ? 1.06 + next() * 0.3 : 0.985 + next() * 0.03;
    onSphere(i, count).forEach((value, axis) => (positions[i * 3 + axis] = value * radius));
    seeds[i] = next();
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aSeed", new BufferAttribute(seeds, 1));
  return geometry;
}

/** Relie des points voisins. aAlong va de 0 à 1 le long de chaque liaison, pour les impulsions. */
export function buildLinks(hubs: number) {
  const next = random(21);
  const nodes = Array.from({ length: hubs }, (_, i) => onSphere(i, hubs));
  const reach = 4.3 / Math.sqrt(hubs);
  const positions: number[] = [];
  const along: number[] = [];
  const seeds: number[] = [];
  for (let i = 0; i < hubs; i++) {
    for (let j = i + 1; j < hubs; j++) {
      const [a, b] = [nodes[i], nodes[j]];
      if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > reach || next() > 0.6) continue;
      const seed = next();
      positions.push(...a, ...b);
      along.push(0, 1);
      seeds.push(seed, seed);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute("aAlong", new BufferAttribute(new Float32Array(along), 1));
  geometry.setAttribute("aSeed", new BufferAttribute(new Float32Array(seeds), 1));
  return geometry;
}

export function buildOrbit(radius: number, segments = 160) {
  const positions = new Float32Array(segments * 3);
  const along = new Float32Array(segments);
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    positions.set([Math.cos(angle) * radius, Math.sin(angle) * radius, 0], i * 3);
    along[i] = i / segments;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aAlong", new BufferAttribute(along, 1));
  return geometry;
}
