import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/api";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const BASE = siteUrl();
  const posts = await getPosts();

  const staticRoutes = ["", "/blog", "/topics", "/about", "/contact"].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date("2026-07-26"),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const postRoutes = posts.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...postRoutes];
}
