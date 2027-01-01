/**
 * Prépare les médias avant chaque build :
 *  - convertit les images de assets/ en WebP, en plusieurs largeurs, dans public/generated/
 *  - vérifie la présence du CV
 *  - écrit data/assets.generated.json, seule source consultée par les composants
 * Une image absente n'est donc jamais référencée : aucun lien cassé possible.
 */
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "assets");
const output = path.join(root, "public", "generated");
const CV = "/documents/CV_Nassia_Chemlal.pdf";
const IMAGE = /\.(png|jpe?g|webp|avif)$/i;

async function convert(file, outName, widths, quality = 78) {
  const input = await readFile(file);
  const { width, height } = await sharp(input).rotate().toBuffer({ resolveWithObject: true }).then((r) => r.info);
  const targets = [...new Set(widths.map((w) => Math.min(w, width)))].sort((a, b) => a - b);
  await mkdir(path.dirname(path.join(output, outName)), { recursive: true });
  const sources = await Promise.all(
    targets.map(async (w) => {
      await sharp(input).rotate().resize(w).webp({ quality, alphaQuality: 90 }).toFile(path.join(output, `${outName}-${w}.webp`));
      return { src: `/generated/${outName}-${w}.webp`, width: w };
    }),
  );
  return { width, height, sources };
}

async function findSingle(name) {
  const files = await readdir(source);
  const match = files.find((f) => IMAGE.test(f) && path.parse(f).name === name);
  return match ? path.join(source, match) : null;
}

/** Sphère statique : affichée pendant le chargement, ou à la place de la 3D. */
function sphereSvg() {
  const count = 520;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const points = Array.from({ length: count }, (_, i) => {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = golden * i;
    return { x: Math.cos(a) * r, y: y * 0.96 - Math.sin(a) * r * 0.28, z: Math.sin(a) * r };
  });
  const at = (v) => (250 + v * 200).toFixed(1);
  const lines = [];
  for (let i = 0; i < count; i += 3) {
    for (let j = i + 1; j < Math.min(count, i + 60); j++) {
      const [p, q] = [points[i], points[j]];
      if (Math.hypot(p.x - q.x, p.y - q.y, p.z - q.z) < 0.2) lines.push(`M${at(p.x)} ${at(p.y)}L${at(q.x)} ${at(q.y)}`);
    }
  }
  const dots = points.map((p) => {
    const depth = (p.z + 1) / 2;
    return `<circle cx="${at(p.x)}" cy="${at(p.y)}" r="${(0.6 + depth * 1.3).toFixed(1)}" fill="${depth > 0.55 ? "#67E8F9" : "#22D3EE"}" opacity="${(0.15 + depth * 0.7).toFixed(2)}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><path d="${lines.join("")}" stroke="#22D3EE" stroke-width=".5" opacity=".28" fill="none"/>${dots.join("")}</svg>`;
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await writeFile(path.join(output, "sphere.svg"), sphereSvg());

const portraitFile = await findSingle("portrait");
let portrait = null;
if (portraitFile) {
  const { isOpaque } = await sharp(portraitFile).stats();
  portrait = { ...(await convert(portraitFile, "portrait", [480, 800, 1100], 82)), cutout: !isOpaque };
}

const aboutFile = await findSingle("a-propos");
const about = aboutFile ? await convert(aboutFile, "a-propos", [640, 1200]) : null;

const projects = {};
const projectsDir = path.join(source, "projects");
if (existsSync(projectsDir)) {
  for (const entry of await readdir(projectsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const files = (await readdir(path.join(projectsDir, entry.name))).filter((f) => IMAGE.test(f)).sort();
    const images = [];
    for (const file of files) {
      const name = path.parse(file).name;
      images.push({ name, ...(await convert(path.join(projectsDir, entry.name, file), `projects/${entry.name}/${name}`, [640, 1440])) });
    }
    if (images.length) projects[entry.name] = images;
  }
}

const cvFile = path.join(root, "public", CV);
const cv = existsSync(cvFile)
  ? { available: true, path: CV, sizeKb: Math.round((await stat(cvFile)).size / 1024) }
  : { available: false, path: CV, sizeKb: 0 };

await writeFile(
  path.join(root, "data", "assets.generated.json"),
  JSON.stringify({ portrait, about, projects, cv }, null, 2),
);
console.log(
  `Médias prêts : portrait ${portrait ? (portrait.cutout ? "détouré" : "cadré") : "absent"}, ` +
    `${Object.values(projects).flat().length} captures, CV ${cv.available ? "présent" : "absent"}.`,
);
