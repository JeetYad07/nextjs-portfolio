import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/github";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const latest = projects
    .map((p) => p.updatedAt)
    .sort()
    .at(-1);

  return [
    { url: site.url, lastModified: latest, changeFrequency: "monthly", priority: 1 },
    {
      url: `${site.url}/projects`,
      lastModified: latest,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...projects.map((p) => ({
      url: `${site.url}/projects/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
