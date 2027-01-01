import generated from "@/data/assets.generated.json";

export interface ResponsiveImage {
  width: number;
  height: number;
  sources: { src: string; width: number }[];
}
export interface ProjectImage extends ResponsiveImage {
  name: string;
}
interface Assets {
  portrait: (ResponsiveImage & { cutout: boolean }) | null;
  about: ResponsiveImage | null;
  projects: Record<string, ProjectImage[]>;
  cv: { available: boolean; path: string; sizeKb: number };
}

export const assets = generated as unknown as Assets;

/** Ajoute le sous-chemin GitHub Pages aux fichiers de public/. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const projectImages = (slug: string): ProjectImage[] => assets.projects[slug] ?? [];
