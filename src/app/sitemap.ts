import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/seo";
import { catalogProducts } from "@/config/catalog";
import { jaipurHubs } from "@/config/jaipur";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.siteUrl) {
    return [];
  }

  return [
    {
      url: `${siteConfig.siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...jaipurHubs.map((hub) => ({
      url: `${siteConfig.siteUrl}/locations/${hub.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...catalogProducts.map((product) => ({
      url: `${siteConfig.siteUrl}/products/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
