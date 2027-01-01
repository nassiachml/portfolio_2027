import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, priority: 1 },
    ...caseStudies.map(({ slug }) => ({ url: `${site.url}/projets/${slug}/`, priority: 0.7 })),
  ];
}
