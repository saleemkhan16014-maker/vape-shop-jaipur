import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Graph } from "schema-dts";
import { MessageCircle, QrCode, ShieldCheck } from "lucide-react";
import {
  getAllBrandHubs,
  getBrandHubBySlug,
  getCategorySlug,
} from "@/config/taxonomy";
import { jaipurHubs } from "@/config/jaipur";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductGridCard } from "@/components/ui/ProductGridCard";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllBrandHubs().map((hub) => ({
    slug: hub.slug,
  }));
}

export async function generateMetadata({
  params,
}: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = getBrandHubBySlug(slug);
  if (!hub) {
    return {
      title: "Brand Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonical = buildAbsoluteUrl(`/brands/${hub.slug}`);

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
          alt: `${hub.displayName} — Vape Shop Jaipur`,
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

function buildBrandJsonLd(
  hub: NonNullable<ReturnType<typeof getBrandHubBySlug>>
): Graph {
  const homeUrl = buildAbsoluteUrl("/");
  const brandsUrl = buildAbsoluteUrl("/brands");
  const brandUrl = buildAbsoluteUrl(`/brands/${hub.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: "Brands", item: brandsUrl },
          { "@type": "ListItem", position: 3, name: hub.displayName, item: brandUrl },
        ],
      },
      {
        "@type": "CollectionPage",
        name: `${hub.displayName} Vapes & Pods in Jaipur`,
        description: hub.seoDescription,
        url: brandUrl,
        isPartOf: { "@id": `${siteConfig.siteUrl}#website` },
        about: { "@type": "Brand", name: hub.brand },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: hub.products.length,
          itemListElement: hub.products.map((product, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: product.name,
            url: buildAbsoluteUrl(`/products/${product.slug}`),
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `How do I verify authentic ${hub.displayName} products in Jaipur?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: hub.verifyTip,
            },
          },
          {
            "@type": "Question",
            name: `Does Vape Shop Jaipur offer same-day delivery for ${hub.displayName}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes. All in-stock ${hub.displayName} items qualify for same-day discreet delivery across Jaipur 302xxx pin codes for verified 18+ adult buyers.`,
            },
          },
        ],
      },
    ],
  };
}

export default async function BrandDetailPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const hub = getBrandHubBySlug(slug);
  if (!hub) {
    notFound();
  }

  const relatedBrands = getAllBrandHubs()
    .filter((b) => b.slug !== hub.slug)
    .slice(0, 8);
  const categoriesInBrand = Array.from(
    new Set(hub.products.map((p) => p.category))
  );
  const whatsappHref = getWhatsappHref(
    `Hello Vape Shop Jaipur, I want to check live Jaipur stock for ${hub.displayName}.`
  );

  return (
    <>
      <JsonLd data={buildBrandJsonLd(hub)} />
      <main id="main-content" className="bg-[#060608] pb-16">
        <section
          aria-labelledby="brand-h1"
          className="border-b border-zinc-900 bg-[#060608] pt-6 pb-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <Link href="/" className="hover:text-orange-400">
                Home
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <Link href="/brands" className="hover:text-orange-400">
                Brands
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span className="font-semibold text-orange-400">{hub.displayName}</span>
            </nav>

            <div className="mt-6 rounded-3xl border border-zinc-800/90 bg-[#0A0A0E] p-6 sm:p-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1.5 text-xs font-bold text-orange-400">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{hub.products.length} Authentic {hub.brand} Product(s) in Jaipur</span>
              </p>

              <h1
                id="brand-h1"
                className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl"
              >
                {hub.displayName} in <span className="text-orange-500">Jaipur</span>
              </h1>

              <p className="mt-2 text-sm font-semibold text-zinc-400">{hub.tagline}</p>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {hub.overview}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-xs font-extrabold text-black transition hover:bg-orange-400 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 fill-black" aria-hidden="true" />
                  <span>Order {hub.brand} on WhatsApp</span>
                </a>
                {categoriesInBrand.map((cat) => (
                  <Link
                    key={cat}
                    href={`/categories/${getCategorySlug(cat)}`}
                    className="inline-flex items-center rounded-xl border border-zinc-800 bg-[#121218] px-4 py-3 text-xs font-bold text-zinc-200 transition hover:border-orange-500/45 hover:text-orange-400"
                  >
                    Browse {cat} &rsaquo;
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Brand Product Catalog */}
        <section
          aria-labelledby="brand-products-heading"
          className="border-b border-zinc-900 bg-[#060608] py-12 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                  100% QR Verified Jaipur Inventory
                </p>
                <h2
                  id="brand-products-heading"
                  className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl"
                >
                  {hub.displayName} Stock at Vape Shop Jaipur
                </h2>
              </div>
              <Link
                href="/brands"
                className="text-xs font-bold text-orange-400 hover:text-orange-300"
              >
                All Brands &rsaquo;
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {hub.products.map((product) => (
                <ProductGridCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Authenticity & Jaipur Delivery Info */}
        <section className="bg-[#07070A] py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 sm:p-8 lg:col-span-7">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-white sm:text-xl">
                  <QrCode className="h-5 w-5 text-orange-400" aria-hidden="true" />
                  <span>How to Verify Original {hub.displayName} in Jaipur</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{hub.verifyTip}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs">
                  <Link href="/verify" className="font-bold text-orange-400 hover:underline">
                    Full QR Verification Guide &rsaquo;
                  </Link>
                  <Link href="/" className="font-bold text-zinc-300 hover:text-orange-400">
                    Back to Vape Shop Jaipur &rsaquo;
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 lg:col-span-5">
                <h2 className="text-base font-extrabold text-white">
                  Same-Day {hub.brand} Delivery Areas
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {jaipurHubs.slice(0, 8).map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="rounded-full border border-zinc-800 bg-[#060608] px-3 py-1.5 text-[11px] font-semibold text-zinc-300 transition hover:border-orange-500/45 hover:text-orange-400"
                    >
                      {loc.name}
                    </Link>
                  ))}
                </div>
                <h3 className="mt-5 text-xs font-extrabold tracking-wider text-zinc-400 uppercase">
                  More Brands in Jaipur
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {relatedBrands.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/brands/${b.slug}`}
                      className="rounded-lg border border-zinc-800 bg-[#060608] px-2.5 py-1 text-[11px] font-bold text-zinc-300 hover:border-orange-500/45 hover:text-orange-400"
                    >
                      {b.brand}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
