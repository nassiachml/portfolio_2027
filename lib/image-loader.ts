import { chemin } from "./chemin";

/** Export statique : pas de serveur pour redimensionner les images, Unsplash s'en charge. */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("https://images.unsplash.com/")) return chemin(src);
  const url = new URL(src);
  const w = Number(url.searchParams.get("w"));
  const h = Number(url.searchParams.get("h"));
  url.searchParams.set("w", String(width));
  if (w && h) url.searchParams.set("h", String(Math.round((width * h) / w)));
  url.searchParams.set("q", String(quality || 75));
  url.searchParams.set("auto", "format");
  return url.href;
}
