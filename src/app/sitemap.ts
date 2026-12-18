import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPublishedPosts, getPublishedProjects } from "@/lib/repo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [publishedProjects, publishedPosts] = await Promise.all([
    getPublishedProjects(),
    getPublishedPosts(),
  ]);

  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/blog", priority: 0.6 },
].map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: r.priority,
  }));

  const projectRoutes: MetadataRoute.Sitemap = [];
  void publishedProjects;

  const postRoutes = publishedPosts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
