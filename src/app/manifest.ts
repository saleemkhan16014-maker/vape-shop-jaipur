import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.brandName,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#060608",
    theme_color: "#060608",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/vape-shop-jaipur-favicon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
