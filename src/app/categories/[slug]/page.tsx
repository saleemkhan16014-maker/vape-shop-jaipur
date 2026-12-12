import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Graph } from "schema-dts";
import { CheckCircle2, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import {
  categoryHubs,
  getCategoryHubBySlug,
  getProductsByCategory,
} from "@/config/taxonomy";
import { jaipurHubs } from "@/config/jaipur";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductGridCard } from "@/components/ui/ProductGridCard";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categoryHubs.map((hub) => ({
    slug: hub.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = getCategoryHubBySlug(slug);
  if (!hub) {
    return {
      title: "Category Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonical = buildAbsoluteUrl(`/categories/${hub.slug}`);

  return {
    title: hub.seoTitle,
    description: hub.seoDescription,
    alternates: { canonical },
    openGraph: {
      title: `${hub.seoTitle} | Vape Shop Jaipur`,
      description: hub.seoDescription,
      type: "website",
      locale: siteConfig.locale,
      url: canonical,
      images: [
        {
          url: siteConfig.ogImagePath,
          width: 1200,
          height: 630,
          alt: `${hub.category} — Vape Shop Jaipur`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${hub.seoTitle} | Vape Shop Jaipur`,
      description: hub.seoDescription,
      images: [siteConfig.ogImagePath],
    },
  };
}

function buildCategoryJsonLd(
  hub: NonNullable<ReturnType<typeof getCategoryHubBySlug>>,
  products: ReturnType<typeof getProductsByCategory>
): Graph {
  const homeUrl = buildAbsoluteUrl("/");
  const categoriesUrl = buildAbsoluteUrl("/categories");
  const categoryUrl = buildAbsoluteUrl(`/categories/${hub.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: "Categories", item: categoriesUrl },
          { "@type": "ListItem", position: 3, name: hub.category, item: categoryUrl },
        ],
      },
      {
        "@type": "CollectionPage",
        name: hub.h1,
        description: hub.seoDescription,
        url: categoryUrl,
        isPartOf: { "@id": `${siteConfig.siteUrl}#website` },
        about: { "@id": `${siteConfig.siteUrl}#organization` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: products.length,
          itemListElement: products.map((product, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: product.name,
            url: buildAbsoluteUrl(`/products/${product.slug}`),
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: hub.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const hub = getCategoryHubBySlug(slug);
  if (!hub) {
    notFound();
  }

  const products = getProductsByCategory(hub.category);
  const otherCategories = categoryHubs.filter((c) => c.slug !== hub.slug);
  const whatsappHref = getWhatsappHref(
    `Hello Vape Shop Jaipur, I am browsing ${hub.category} and want to confirm stock and same-day Jaipur delivery.`
  );

  return (
    <>
      <JsonLd data={buildCategoryJsonLd(hub, products)} />
      <main id="main-content" className="bg-[#060608] pb-16">
        {/* Top Hero */}
        <section
          aria-labelledby="category-h1"
          className="border-b border-zinc-900 bg-[#060608] pt-6 pb-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <Link href="/" className="hover:text-orange-400">
                Home
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <Link href="/categories" className="hover:text-orange-400">
                Categories
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span className="font-semibold text-orange-400">{hub.category}</span>
            </nav>

            <div className="mt-6 rounded-3xl border border-zinc-800/90 bg-[#0A0A0E] p-6 sm:p-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1.5 text-xs font-bold text-orange-400">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{products.length} QR-Verified Products • Jaipur Stock</span>
              </p>

              <h1
                id="category-h1"
                className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl"
              >
                {hub.h1}
              </h1>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {hub.heroSummary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-xs font-extrabold text-black transition hover:bg-orange-400 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 fill-black" aria-hidden="true" />
                  <span>Order {hub.shortLabel} on WhatsApp</span>
                </a>
                <Link
                  href="/verify"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#121218] px-5 py-3 text-xs font-bold text-zinc-200 transition hover:border-orange-500/45 hover:text-white sm:text-sm"
                >
                  <span>How QR Verification Works</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section
          aria-labelledby="category-products-heading"
          className="border-b border-zinc-900 bg-[#060608] py-12 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                  Vape Shop Jaipur Catalog
                </p>
                <h2
                  id="category-products-heading"
                  className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl"
                >
                  All {hub.category} ({products.length})
                </h2>
              </div>
              <Link
                href="/categories"
                className="text-xs font-bold text-orange-400 hover:text-orange-300"
              >
                Explore All Categories &rsaquo;
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductGridCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Buying Guide & Checklist */}
        <section
          aria-labelledby="category-guide-heading"
          className="border-b border-zinc-900 bg-[#07070A] py-12 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2
                  id="category-guide-heading"
                  className="text-2xl font-extrabold text-white sm:text-3xl"
                >
                  {hub.editorialHeading}
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-300">
                  {hub.editorialParagraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <p className="mt-4 text-xs text-zinc-400">
                  Back to{" "}
                  <Link href="/" className="font-semibold text-orange-400 hover:underline">
                    Vape Shop Jaipur Homepage
                  </Link>{" "}
                  or explore{" "}
                  <Link href="/locations" className="font-semibold text-orange-400 hover:underline">
                    Jaipur Delivery Zones
                  </Link>
                  .
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 lg:col-span-5">
                <h3 className="text-base font-extrabold text-white">
                  Jaipur Buyer Checklist
                </h3>
                <ul className="mt-4 space-y-3">
                  {hub.buyingChecklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-orange-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs + Cross-Links */}
        <section
          aria-labelledby="category-faq-heading"
          className="bg-[#060608] py-12 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 sm:p-8 lg:col-span-7">
                <h2 id="category-faq-heading" className="text-xl font-extrabold text-white sm:text-2xl">
                  {hub.category} — Jaipur FAQs
                </h2>
                <div className="mt-5 space-y-5">
                  {hub.faqs.map((faq) => (
                    <div key={faq.question} className="border-t border-zinc-800/70 pt-4 first:border-t-0 first:pt-0">
                      <h3 className="text-sm font-bold text-orange-400">{faq.question}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6">
                  <h2 className="text-base font-extrabold text-white">Other Jaipur Categories</h2>
                  <div className="mt-4 grid grid-cols-1 gap-2.5">
                    {otherCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/categories/${cat.slug}`}
                        className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#060608] px-4 py-2.5 text-xs font-bold text-zinc-200 transition hover:border-orange-500/45 hover:text-orange-400"
                      >
                        <span>{cat.category}</span>
                        <span className="text-orange-400">&rsaquo;</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6">
                  <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
                    <MapPin className="h-4 w-4 text-orange-400" aria-hidden="true" />
                    <span>Top Jaipur Delivery Hubs</span>
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {jaipurHubs.slice(0, 8).map((loc) => (
                      <Link
                        key={loc.slug}
                        href={`/locations/${loc.slug}`}
                        className="rounded-full border border-zinc-800 bg-[#060608] px-3 py-1.5 text-[11px] font-semibold text-zinc-300 transition hover:border-orange-500/45 hover:text-orange-400"
                      >
                        {loc.name} ({loc.pinCodes[0]})
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
