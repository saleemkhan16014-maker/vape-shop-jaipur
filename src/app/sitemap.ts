import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/seo";
import { catalogProducts } from "@/config/catalog";
import { jaipurHubs } from "@/config/jaipur";
import { blogPosts } from "@/config/blog";
import { categoryHubs, getAllBrandHubs } from "@/config/taxonomy";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const brandHubs = getAllBrandHubs();
  const defaultLastMod = new Date("2026-12-24");

  return [
    {
      url: `${base}/`,
      lastModified: defaultLastMod,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/categories`,
      lastModified: defaultLastMod,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...categoryHubs.map((cat) => ({
      url: `${base}/categories/${cat.slug}`,
      lastModified: defaultLastMod,
      changeFrequency: "weekly" as const,
      priority: 0.92,
    })),
    {
      url: `${base}/brands`,
      lastModified: defaultLastMod,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    ...brandHubs.map((brand) => ({
      url: `${base}/brands/${brand.slug}`,
      lastModified: defaultLastMod,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    })),
    {
      url: `${base}/locations`,
      lastModified: defaultLastMod,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...jaipurHubs.map((hub) => ({
      url: `${base}/locations/${hub.slug}`,
      lastModified: defaultLastMod,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    {
      url: `${base}/verify`,
      lastModified: defaultLastMod,
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${base}/blog`,
      lastModified: defaultLastMod,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.publishedIso),
      changeFrequency: "monthly" as const,
      priority: 0.82,
    })),
    {
      url: `${base}/contact`,
      lastModified: defaultLastMod,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...catalogProducts.map((product) => ({
      url: `${base}/products/${product.slug}`,
      lastModified: defaultLastMod,
      changeFrequency: "weekly" as const,
      priority: 0.82,
      images: [`${base}${product.image}`],
    })),
  ];
}
