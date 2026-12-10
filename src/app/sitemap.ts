import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/seo";
import { catalogProducts } from "@/config/catalog";
import { jaipurHubs } from "@/config/jaipur";
import { blogPosts } from "@/config/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;

  return [
    {
      url: `${base}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/locations`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${base}/blog`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/contact`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...jaipurHubs.map((hub) => ({
      url: `${base}/locations/${hub.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...catalogProducts.map((product) => ({
      url: `${base}/products/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
