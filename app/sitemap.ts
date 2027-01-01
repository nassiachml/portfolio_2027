import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, priority: 1 },
    ...projects.map(({ slug }) => ({ url: `${site.url}/projets/${slug}/`, priority: 0.7 })),
  ];
}
