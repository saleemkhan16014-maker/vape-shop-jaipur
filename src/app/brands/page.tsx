import type { Metadata } from "next";
import Link from "next/link";
import type { Graph } from "schema-dts";
import { ArrowRight, Award, MessageCircle } from "lucide-react";
import { getAllBrandHubs } from "@/config/taxonomy";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";

const canonical = buildAbsoluteUrl("/brands");
const pageTitle = "Authentic Vape Brands in Jaipur — Elf Bar, Uwell & More";
const pageDescription =
  "Explore all 19 original vape brands stocked at Vape Shop Jaipur: Elf Bar, Lost Mary, iGET, Uwell Caliburn, Vaporesso, VOOPOO, Geekvape, Nasty & Pod Salt. 18+.";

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
        alt: "Vape Shop Jaipur — 19 Original International Vape Brands",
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

function buildBrandsIndexJsonLd(): Graph {
  const homeUrl = buildAbsoluteUrl("/");
  const brands = getAllBrandHubs();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: "Brands", item: canonical },
        ],
      },
      {
        "@type": "CollectionPage",
        name: pageTitle,
        description: pageDescription,
        url: canonical,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: brands.length,
          itemListElement: brands.map((b, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: b.displayName,
            url: buildAbsoluteUrl(`/brands/${b.slug}`),
          })),
        },
      },
    ],
  };
}

export default function BrandsIndexPage() {
  const brands = getAllBrandHubs();
  const whatsappHref = getWhatsappHref();

  return (
    <>
      <JsonLd data={buildBrandsIndexJsonLd()} />
      <main id="main-content" className="bg-[#060608] pb-16">
        <section
          aria-labelledby="brands-page-h1"
          className="border-b border-zinc-900 bg-[#060608] pt-6 pb-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
              <Link href="/" className="hover:text-orange-400">
                Home
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span className="font-semibold text-orange-400">Brands</span>
            </nav>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1.5 text-xs font-bold text-orange-400">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{brands.length} Factory-Sealed Brands • Jaipur Stock</span>
            </p>

            <h1
              id="brands-page-h1"
              className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl"
            >
              Original Vape Brands in <span className="text-orange-500">Jaipur</span>
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Every brand stocked at{" "}
              <Link href="/" className="font-semibold text-orange-400 hover:underline">
                Vape Shop Jaipur
              </Link>{" "}
              comes sealed with manufacturer security QR stickers for instant verification before use. Select a brand below to view live Jaipur stock and specifications.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {brands.map((b) => (
                <article
                  key={b.slug}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 transition hover:border-orange-500/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black tracking-widest text-orange-400 uppercase">
                        {b.brand}
                      </span>
                      <span className="rounded-full border border-zinc-800 bg-[#060608] px-2.5 py-1 text-[11px] font-bold text-zinc-300">
                        {b.products.length} {b.products.length === 1 ? "Item" : "Items"}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-extrabold text-white">
                      {b.displayName} in Jaipur
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {b.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-4">
                    <Link
                      href={`/brands/${b.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-400 hover:text-orange-300"
                    >
                      <span>View {b.brand} Stock</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/verify"
                      className="text-[11px] font-semibold text-zinc-500 hover:text-zinc-300"
                    >
                      QR Verify &rsaquo;
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6">
              <p className="text-sm text-zinc-300">
                Looking for a specific flavor or replacement coil for any brand above? Confirm live Jaipur stock directly on WhatsApp.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-xs font-extrabold text-black transition hover:bg-orange-400"
              >
                <MessageCircle className="h-4 w-4 fill-black" aria-hidden="true" />
                <span>Check Stock on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
