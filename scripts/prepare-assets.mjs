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

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const portraitFile = await findSingle("portrait");
const portrait = portraitFile ? await convert(portraitFile, "portrait", [240, 480, 720], 84) : null;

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
  `Médias prêts : portrait ${portrait ? "présent" : "absent"}, ` +
    `${Object.values(projects).flat().length} captures, CV ${cv.available ? "présent" : "absent"}.`,
);
