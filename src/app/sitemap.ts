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
      priority: 0.95,
    },
    ...categoryHubs.map((cat) => ({
      url: `${base}/categories/${cat.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.92,
    })),
    {
      url: `${base}/brands`,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    ...brandHubs.map((brand) => ({
      url: `${base}/brands/${brand.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    })),
    {
      url: `${base}/locations`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...jaipurHubs.map((hub) => ({
      url: `${base}/locations/${hub.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    {
      url: `${base}/verify`,
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${base}/blog`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.82,
    })),
    {
      url: `${base}/contact`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...catalogProducts.map((product) => ({
      url: `${base}/products/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.82,
      images: [`${base}${product.image}`],
    })),
  ];
}
