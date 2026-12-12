import type { Metadata } from "next";
import Link from "next/link";
import type { Graph } from "schema-dts";
import { ArrowRight, Layers, MessageCircle, ShieldCheck } from "lucide-react";
import {
  categoryHubs,
  getAllBrandHubs,
  getProductsByCategory,
} from "@/config/taxonomy";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";

const canonical = buildAbsoluteUrl("/categories");
const pageTitle = "Vape Categories in Jaipur — Disposables, Pods & E-Liquids";
const pageDescription =
  "Browse all 5 verified Vape Shop Jaipur categories: Disposable Vapes, Pod Systems, Starter Kits, Nicotine Salts & Original Replacement Coils with same-day Jaipur delivery.";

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
        alt: "Vape Shop Jaipur Categories — Disposables, Pod Kits, E-Liquids & Coils",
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

function buildCategoriesJsonLd(): Graph {
  const homeUrl = buildAbsoluteUrl("/");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: "Categories", item: canonical },
        ],
      },
      {
        "@type": "CollectionPage",
        name: pageTitle,
        description: pageDescription,
        url: canonical,
        isPartOf: { "@id": `${siteConfig.siteUrl}#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: categoryHubs.map((hub, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: hub.category,
            url: buildAbsoluteUrl(`/categories/${hub.slug}`),
          })),
        },
      },
    ],
  };
}

export default function CategoriesIndexPage() {
  const brands = getAllBrandHubs();
  const whatsappHref = getWhatsappHref();

  return (
    <>
      <JsonLd data={buildCategoriesJsonLd()} />
      <main id="main-content" className="bg-[#060608] pb-16">
        <section
          aria-labelledby="categories-h1"
          className="border-b border-zinc-900 bg-[#060608] pt-6 pb-14 sm:pb-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
              <Link href="/" className="hover:text-orange-400">
                Home
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span className="font-semibold text-orange-400">Categories</span>
            </nav>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1.5 text-xs font-bold text-orange-400">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>5 Curated Categories • Jaipur Stock</span>
            </p>

            <h1
              id="categories-h1"
              className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl"
            >
              Vape Categories in <span className="text-orange-500">Jaipur</span>
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Explore 100% QR-verified products stocked at{" "}
              <Link href="/" className="font-semibold text-orange-400 hover:underline">
                Vape Shop Jaipur
              </Link>
              . Choose from high-puff disposable vapes, refillable pod kits, sub-ohm starter mods, 30ml UK nicotine salts, and genuine replacement coils with same-day discreet Jaipur delivery.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {categoryHubs.map((hub) => {
                const count = getProductsByCategory(hub.category).length;
                return (
                  <article
                    key={hub.slug}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 transition hover:border-orange-500/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[11px] font-bold text-orange-400">
                          {count} Products
                        </span>
                        <span className="text-[11px] font-semibold text-zinc-500">
                          Same-Day Jaipur
                        </span>
                      </div>
                      <h2 className="mt-4 text-xl font-extrabold text-white">
                        {hub.category}
                      </h2>
                      <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        {hub.heroSummary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-4">
                      <Link
                        href={`/categories/${hub.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-400 hover:text-orange-300"
                      >
                        <span>Explore {hub.shortLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <span className="text-[11px] text-zinc-500">QR Verified</span>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Quick Brand & Support Strip */}
            <div className="mt-12 rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 uppercase">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Browse By Brand ({brands.length} Official Brands)</span>
                  </p>
                  <p className="mt-2 text-sm text-zinc-300">
                    Looking for Elf Bar, Lost Mary, Uwell Caliburn, Vaporesso, or iGET in Jaipur? Browse our dedicated brand storefronts or confirm live stock on WhatsApp.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/brands"
                    className="rounded-xl border border-zinc-800 bg-[#121218] px-5 py-3 text-xs font-bold text-zinc-200 transition hover:border-orange-500/45 hover:text-white"
                  >
                    View All {brands.length} Brands &rsaquo;
                  </Link>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-xs font-extrabold text-black transition hover:bg-orange-400"
                  >
                    <MessageCircle className="h-4 w-4 fill-black" aria-hidden="true" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
