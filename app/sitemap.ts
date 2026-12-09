import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { industriesData } from "@/data/industries";
import { portfolioProjects } from "@/data/portfolio";
import { insightArticles } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/website-development",
    "/ecommerce-development",
    "/web-application-development",
    "/custom-software-development",
    "/mobile-app-development",
    "/industries",
    "/portfolio",
    "/insights",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookie-policy",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : route.includes("development") ? 0.9 : 0.7,
  }));

  const industryEntries: MetadataRoute.Sitemap = industriesData.map((ind) => ({
    url: absoluteUrl(ind.path),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const portfolioEntries: MetadataRoute.Sitemap = portfolioProjects.map(
    (project) => ({
      url: absoluteUrl(`/portfolio/${project.slug}`),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const insightEntries: MetadataRoute.Sitemap = insightArticles.map(
    (article) => ({
      url: absoluteUrl(`/insights/${article.slug}`),
      lastModified: article.publishedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [
    ...staticEntries,
    ...industryEntries,
    ...portfolioEntries,
    ...insightEntries,
  ];
}
