import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { locations } from "@/lib/locations";
import { blogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const routes = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/a-propos", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/devis", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/confidentialite", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/conditions", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/cookies", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const landingRoutes = [
    { path: "/menage-airbnb-paris", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/nettoyage-bureaux-paris", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/nettoyage", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
  ];

  const locationRoutes = locations.map((l) => ({
    path: `/nettoyage/${l.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  const blogRoutes = blogPosts.map((p) => ({
    path: `/blog/${p.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
    lastModified: new Date(p.date),
  }));

  type Route = {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
    lastModified?: Date;
  };
  const all: Route[] = [
    ...routes,
    ...landingRoutes,
    ...locationRoutes,
    ...blogRoutes,
  ];

  return all.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: route.lastModified ?? now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
