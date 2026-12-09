import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/seo";
import { catalogProducts } from "@/config/catalog";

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
    ...catalogProducts.map((product) => ({
      url: `${siteConfig.siteUrl}/products/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
