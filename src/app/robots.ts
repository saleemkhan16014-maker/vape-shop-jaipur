import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/seo";

export default function robots(): MetadataRoute.Robots {
  const rules: MetadataRoute.Robots["rules"] = {
    userAgent: "*",
    allow: "/",
    disallow: ["/api/"],
  };

  if (siteConfig.siteUrl) {
    return {
      rules,
      sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
      host: siteConfig.siteUrl,
    };
  }

  return {
    rules,
  };
}
