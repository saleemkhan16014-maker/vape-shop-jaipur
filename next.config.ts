import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "vapeshopinjaipur.in" }],
        destination: "https://www.vapeshopinjaipur.in/:path*",
        permanent: true,
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/shop",
        destination: "/categories",
        permanent: true,
      },
      {
        source: "/products",
        destination: "/categories",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/#about",
        permanent: true,
      },
      {
        source: "/faq",
        destination: "/#faq",
        permanent: true,
      },
      { source: "/locations/adarsh-nagar", destination: "/locations/raja-park", permanent: true },
      { source: "/locations/jawahar-nagar", destination: "/locations/raja-park", permanent: true },
      { source: "/locations/bapu-nagar", destination: "/locations/tonk-road", permanent: true },
      { source: "/locations/lal-kothi", destination: "/locations/tonk-road", permanent: true },
      { source: "/locations/gandhi-nagar", destination: "/locations/tonk-road", permanent: true },
      { source: "/locations/shastri-nagar", destination: "/locations/bani-park", permanent: true },
      { source: "/locations/sindhi-camp", destination: "/locations/bani-park", permanent: true },
      { source: "/locations/sodala", destination: "/locations/civil-lines", permanent: true },
      { source: "/locations/sitapura", destination: "/locations/jagatpura", permanent: true },
      { source: "/locations/sanganer", destination: "/locations/pratap-nagar", permanent: true },
      { source: "/locations/gopalpura-bypass", destination: "/locations/durgapura", permanent: true },
      { source: "/locations/shyam-nagar", destination: "/locations/nirman-nagar", permanent: true },
      { source: "/locations/ajmer-road", destination: "/locations/nirman-nagar", permanent: true },
      { source: "/locations/murlipura-vki", destination: "/locations/vidyadhar-nagar", permanent: true },
      { source: "/locations/amer-road", destination: "/locations/johari-bazar", permanent: true },
      { source: "/locations/transport-nagar", destination: "/locations/johari-bazar", permanent: true },
      { source: "/locations/sirsi-road", destination: "/locations/vaishali-nagar", permanent: true },
      { source: "/locations/chitrakoot", destination: "/locations/vaishali-nagar", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
