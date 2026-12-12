import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Graph } from "schema-dts";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/config/blog";
import { formatInr, getProductBySlug } from "@/config/catalog";
import { jaipurHubs } from "@/config/jaipur";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonical = buildAbsoluteUrl(`/blog/${post.slug}`);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical },
    openGraph: {
      title: `${post.title} | Vape Shop Jaipur`,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedIso,
      locale: siteConfig.locale,
      url: canonical,
      images: [
        {
          url: siteConfig.ogImagePath,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Vape Shop Jaipur`,
      description: post.excerpt,
      images: [siteConfig.ogImagePath],
    },
  };
}

function buildBlogPostJsonLd(
  post: NonNullable<ReturnType<typeof getBlogPostBySlug>>
): Graph {
  const baseId = siteConfig.siteUrl;
  const homeUrl = buildAbsoluteUrl("/");
  const blogUrl = buildAbsoluteUrl("/blog");
  const articleUrl = buildAbsoluteUrl(`/blog/${post.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
          { "@type": "ListItem", position: 3, name: post.title, item: articleUrl },
        ],
      },
      {
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedIso,
        dateModified: post.publishedIso,
        articleSection: post.category,
        inLanguage: siteConfig.language,
        url: articleUrl,
        image: buildAbsoluteUrl(siteConfig.ogImagePath),
        author: {
          "@type": "Organization",
          name: siteConfig.brandName,
          url: homeUrl,
        },
        publisher: { "@id": `${baseId}#organization` },
      },
    ],
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const featuredProducts = post.relatedProductSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const whatsappHref = getWhatsappHref(
    `Hello Vape Shop Jaipur, I read "${post.title}" and want to check Jaipur stock.`
  );

  return (
    <>
      <JsonLd data={buildBlogPostJsonLd(post)} />
      <main id="main-content" className="bg-[#060608] pb-16">
        <article className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <Link href="/" className="hover:text-orange-400">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-orange-400">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate font-semibold text-orange-400">{post.title}</span>
          </nav>

          {/* Article Header */}
          <header className="mt-6 border-b border-zinc-800/80 pb-6">
            <p className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="rounded-full border border-orange-500/35 bg-orange-500/10 px-3 py-1 font-bold text-orange-400">
                {post.category}
              </span>
              <time dateTime={post.publishedIso}>{post.dateLabel}</time>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
            </p>

            <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
              {post.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {post.excerpt}
            </p>
          </header>

          {/* Article Body */}
          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-orange-400"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Mentioned Products in Jaipur */}
          {featuredProducts.length > 0 && (
            <section
              aria-labelledby="blog-products-heading"
              className="mt-12 border-t border-zinc-800/80 pt-8"
            >
              <h2
                id="blog-products-heading"
                className="text-lg font-extrabold text-white sm:text-xl"
              >
                Devices Featured in This Jaipur Guide
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {featuredProducts.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    className="group flex items-center gap-3.5 rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-3 transition hover:border-orange-500/50"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#060608]">
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-white group-hover:text-orange-400">
                        {product.name}
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-orange-500">
                        {formatInr(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Jaipur Locations & WhatsApp Box */}
          <div className="mt-10 rounded-2xl border border-orange-500/35 bg-[#0C0C12] p-6">
            <h2 className="text-lg font-extrabold text-white">
              Need Same-Day Vape Delivery in Jaipur?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              Check live QR-verified stock at{" "}
              <Link href="/" className="font-semibold text-orange-400 hover:underline">
                Vape Shop Jaipur
              </Link>{" "}
              for{" "}
              {jaipurHubs
                .slice(0, 5)
                .map((h) => h.name)
                .join(", ")}
              , and all Jaipur 302xxx zones directly with our WhatsApp concierge.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="orange-glow-btn inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-extrabold text-black transition hover:bg-orange-400"
              >
                <MessageCircle className="h-3.5 w-3.5 fill-black" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#060608] px-5 py-2.5 text-xs font-bold text-zinc-200 hover:border-orange-500/50"
              >
                <span>View All {jaipurHubs.length} Jaipur Hubs</span>
              </Link>
              <Link
                href="/verify"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#060608] px-5 py-2.5 text-xs font-bold text-zinc-200 hover:border-orange-500/50"
              >
                <span>QR Authenticity Check</span>
              </Link>
              {post.relatedCategorySlugs?.map((catSlug) => (
                <Link
                  key={catSlug}
                  href={`/categories/${catSlug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#060608] px-4 py-2.5 text-xs font-bold text-orange-400 hover:border-orange-500/50"
                >
                  <span>Shop Category &rsaquo;</span>
                </Link>
              ))}
            </div>
          </div>

          {/* More Guides */}
          <section
            aria-labelledby="more-guides-heading"
            className="mt-12 border-t border-zinc-800/80 pt-8"
          >
            <div className="flex items-center justify-between">
              <h2 id="more-guides-heading" className="text-lg font-extrabold text-white">
                More Jaipur Vape Guides
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 hover:text-orange-300"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Guides</span>
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {otherPosts.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-4 transition hover:border-orange-500/50"
                >
                  <div>
                    <p className="text-[11px] font-bold text-orange-400">{other.category}</p>
                    <h3 className="mt-1.5 text-sm font-bold text-white group-hover:text-orange-400">
                      {other.title}
                    </h3>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-zinc-400 group-hover:text-orange-400">
                    <span>Read guide</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
