import type { Metadata } from "next";
import Link from "next/link";
import type { Graph } from "schema-dts";
import { blogPosts } from "@/config/blog";
import { buildAbsoluteUrl, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { BlogCatalogClient } from "@/components/sections/BlogCatalogClient";

const canonical = buildAbsoluteUrl("/blog");
const pageTitle = "Vape Blog — Buying Guides & Reviews";
const pageDescription =
  "Read expert buying guides, Elf Bar & Lost Mary reviews, QR authenticity checks, and Jaipur vape delivery advice from Vape Shop Jaipur.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical },
  openGraph: {
    title: `${pageTitle} | Vape Shop Jaipur`,
    description: pageDescription,
    type: "website",
    locale: siteConfig.locale,
    url: canonical,
    images: [
      {
        url: siteConfig.ogImagePath,
        width: 1200,
        height: 630,
        alt: "Vape Shop Jaipur Blog — Buying Guides & Reviews",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Vape Shop Jaipur`,
    description: pageDescription,
    images: [siteConfig.ogImagePath],
  },
};

function buildBlogIndexJsonLd(): Graph {
  const homeUrl = buildAbsoluteUrl("/");
  const baseId = siteConfig.siteUrl;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: canonical },
        ],
      },
      {
        "@type": "Blog",
        name: "Vape Shop Jaipur Blog",
        description: pageDescription,
        url: canonical,
        publisher: { "@id": `${baseId}#organization` },
        blogPost: blogPosts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          datePublished: post.publishedIso,
          url: buildAbsoluteUrl(`/blog/${post.slug}`),
        })),
      },
    ],
  };
}

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={buildBlogIndexJsonLd()} />
      <main id="main-content" className="bg-[#060608] pb-16">
        <section
          aria-labelledby="blog-h1"
          className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12"
        >
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
            <Link href="/" className="hover:text-orange-400">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-zinc-200">Blog</span>
          </nav>

          <h1
            id="blog-h1"
            className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Vape <span className="text-orange-500">Blog</span>
          </h1>
          <p className="mt-2.5 text-sm text-zinc-400 sm:text-base">
            Buying guides, brand comparisons and Jaipur delivery advice.
          </p>

          <BlogCatalogClient />
        </section>
      </main>
    </>
  );
}
