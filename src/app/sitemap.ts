import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/seo";
import { catalogProducts } from "@/config/catalog";
import { jaipurHubs } from "@/config/jaipur";
import { blogPosts } from "@/config/blog";
import { categoryHubs, getAllBrandHubs } from "@/config/taxonomy";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const brandHubs = getAllBrandHubs();

  return [
    {
      url: `${base}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/categories`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...categoryHubs.map((cat) => ({
      url: `${base}/categories/${cat.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    {
      url: `${base}/brands`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...brandHubs.map((brand) => ({
      url: `${base}/brands/${brand.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${base}/locations`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...jaipurHubs.map((hub) => ({
      url: `${base}/locations/${hub.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    {
      url: `${base}/verify`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/blog`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.publishedIso),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${base}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...catalogProducts.map((product) => ({
      url: `${base}/products/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
