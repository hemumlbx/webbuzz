import type { MetadataRoute } from "next";
import { INDUSTRIES } from "@/lib/industries";
import { getInsights } from "@/lib/insights";
import { SERVICES, SITE } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/work", priority: 0.8 },
    { path: "/process", priority: 0.6 },
    { path: "/insights", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p.path}`, changeFrequency: "monthly" as const, priority: p.priority })),
    ...SERVICES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...INDUSTRIES.map((i) => ({ url: `${SITE.url}/work/${i.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...(await getInsights()).map((i) => ({
      url: `${SITE.url}/insights/${i.slug}`,
      lastModified: new Date(i.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
