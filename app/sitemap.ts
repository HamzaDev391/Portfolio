import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }, ...projects.map(({ slug }) => ({ url: `${siteUrl}/projects/${slug}/`, changeFrequency: "yearly" as const, priority: 0.7 }))];
}
