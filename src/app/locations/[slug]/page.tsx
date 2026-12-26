import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Graph } from "schema-dts";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Truck,
} from "lucide-react";
import { getHubBySlug, jaipurHubs } from "@/config/jaipur";
import { catalogProducts } from "@/config/catalog";
import { categoryHubs } from "@/config/taxonomy";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductGridCard } from "@/components/ui/ProductGridCard";

interface LocationPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return jaipurHubs.map((hub) => ({
    slug: hub.slug,
  }));
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = getHubBySlug(slug);
  if (!hub) {
    return {
      title: "Location Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonical = buildAbsoluteUrl(`/locations/${hub.slug}`);
  const title = `Vape Delivery in ${hub.name}, Jaipur (${hub.pinCodes[0]})`;
  const description = `Same-day discreet vape delivery in ${hub.name}, Jaipur (${hub.pinCodes.join(
    ", "
  )}) by Vape Shop Jaipur. QR-verified disposables, pods & nicotine salts. 18+.`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Vape Shop Jaipur`,
      description,
      type: "website",
      locale: siteConfig.locale,
      url: canonical,
      images: [
        {
          url: siteConfig.ogImagePath,
          width: 1200,
          height: 630,
          alt: `Same-Day Vape Delivery in ${hub.name}, Jaipur — Vape Shop Jaipur`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Vape Shop Jaipur`,
      description,
      images: [siteConfig.ogImagePath],
    },
  };
}

function buildLocationJsonLd(hub: NonNullable<ReturnType<typeof getHubBySlug>>): Graph {
  const baseId = siteConfig.siteUrl;
  const orgId = `${baseId}#organization`;
  const homeUrl = buildAbsoluteUrl("/");
  const locationsUrl = buildAbsoluteUrl("/locations");
  const locationUrl = buildAbsoluteUrl(`/locations/${hub.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: "Locations", item: locationsUrl },
          {
            "@type": "ListItem",
            position: 3,
            name: `${hub.name}, Jaipur`,
            item: locationUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${baseId}#hub-${hub.slug}`,
        name: `Same-Day Vape Delivery in ${hub.name}, Jaipur`,
        serviceType: "Same-Day Express Vape Delivery",
        description: hub.localGuide,
        provider: { "@id": orgId },
        url: locationUrl,
        areaServed: hub.pinCodes.map((pin) => ({
          "@type": "Place" as const,
          name: `${hub.name}, Jaipur, Rajasthan (${pin})`,
          address: {
            "@type": "PostalAddress" as const,
            addressLocality: "Jaipur",
            addressRegion: "RJ",
            postalCode: pin,
            addressCountry: "IN",
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `How fast can I get vape delivery in ${hub.name}, Jaipur?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Vape Shop Jaipur operates same-day express dispatch serving ${hub.name} (${hub.landmarks}) across pin codes ${hub.pinCodes.join(
                ", "
              )} after WhatsApp stock confirmation.`,
            },
          },
          {
            "@type": "Question",
            name: `Are products delivered to ${hub.name} 100% authentic?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes. Every device features a manufacturer scratch-and-verify security hologram QR code that can be authenticated directly on official brand portals.`,
            },
          },
        ],
      },
    ],
  };
}

export default async function LocationDetailPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const hub = getHubBySlug(slug);
  if (!hub) {
    notFound();
  }

  const hubIndex = Math.max(
    0,
    jaipurHubs.findIndex((h) => h.slug === hub.slug)
  );
  const startOffset = (hubIndex * 4) % catalogProducts.length;
  const rotatedCatalog = [
    ...catalogProducts.slice(startOffset),
    ...catalogProducts.slice(0, startOffset),
  ];
  const featuredHubProducts = rotatedCatalog.slice(0, 8);

  const nearbyHubs = hub.nearbySlugs
    .map((s) => getHubBySlug(s))
    .filter((h): h is NonNullable<typeof h> => Boolean(h));

  const landmarkList = hub.landmarks
    .split(/,|&/)
    .map((s) => s.trim())
    .filter(Boolean);

  const whatsappHref = getWhatsappHref(
    `Hello Vape Shop Jaipur, I want same-day delivery in ${hub.name} (${hub.pinCodes[0]}). Please share available stock.`
  );

  return (
    <>
      <JsonLd data={buildLocationJsonLd(hub)} />
      <main id="main-content" className="bg-[#060608]">
        {/* Top Breadcrumb Bar */}
        <div className="border-b border-zinc-900 bg-[#08080C] py-3.5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-zinc-400">
              <Link href="/" className="hover:text-orange-400">
                Home
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <Link href="/locations" className="hover:text-orange-400">
                Locations
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span className="font-semibold text-orange-400">{hub.name}</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-[#0D0D13] px-3 py-1 text-[11px] font-semibold text-zinc-300">
              <MapPin className="h-3 w-3 text-orange-400" aria-hidden="true" />
              <span>Hub: {hub.name}</span>
            </span>
          </div>
        </div>

        {/* Hero Summary Card (Matches Template Screenshots 8–9) */}
        <section
          aria-labelledby="location-h1"
          className="border-b border-zinc-900 bg-[#060608] py-10 sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-zinc-800/90 bg-[#0A0A0E] p-6 sm:p-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1.5 text-xs font-bold text-orange-400">
                <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
                <span>Same-Day Express Delivery Active</span>
              </p>

              <h1
                id="location-h1"
                className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl"
              >
                Same-Day Vape Delivery in{" "}
                <span className="text-orange-500">{hub.name}, Jaipur</span>
              </h1>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {hub.localGuide}{" "}
                Every order dispatched to {hub.name} ({hub.pinCodes.join(", ")}) comes directly from{" "}
                <Link href="/" className="font-semibold text-orange-400 hover:underline">
                  Vape Shop Jaipur
                </Link>{" "}
                with sealed manufacturer QR verification, plain unbranded packaging, and verified 18+ adult handover.
              </p>

              {/* 4 Mini Summary Cards */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                <div className="rounded-2xl border border-zinc-800/90 bg-[#060608] p-4">
                  <p className="text-[10px] font-extrabold tracking-wider text-zinc-500 uppercase">
                    Estimated Dispatch
                  </p>
                  <p className="mt-1.5 text-sm font-extrabold text-orange-400">
                    Same-Day Jaipur
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-800/90 bg-[#060608] p-4">
                  <p className="text-[10px] font-extrabold tracking-wider text-zinc-500 uppercase">
                    Dispatch Hub
                  </p>
                  <p className="mt-1.5 truncate text-sm font-extrabold text-white">
                    {hub.name} ({hub.zoneDirection})
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-800/90 bg-[#060608] p-4">
                  <p className="text-[10px] font-extrabold tracking-wider text-zinc-500 uppercase">
                    Authenticity
                  </p>
                  <p className="mt-1.5 text-sm font-extrabold text-orange-400">
                    100% QR Verified
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-800/90 bg-[#060608] p-4">
                  <p className="text-[10px] font-extrabold tracking-wider text-zinc-500 uppercase">
                    Packaging
                  </p>
                  <p className="mt-1.5 text-sm font-extrabold text-white">
                    Plain Discreet Box
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-xs font-extrabold text-black transition hover:bg-orange-400 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 fill-black" aria-hidden="true" />
                  <span>Order on WhatsApp ({hub.name})</span>
                </a>
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#101016] px-5 py-3 text-xs font-bold text-zinc-200 transition hover:border-orange-500/45 hover:text-white sm:text-sm"
                >
                  <span>All {jaipurHubs.length} Jaipur Hubs</span>
                </Link>
              </div>
            </div>

            {/* 2 Info Boxes Side-by-Side (Pincodes & Key Delivery Points) */}
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6">
                <h2 className="flex items-center gap-2 text-sm font-extrabold text-white">
                  <MapPin className="h-4 w-4 text-orange-400" aria-hidden="true" />
                  <span>Pincodes Covered in {hub.name}</span>
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {hub.pinCodes.map((pin) => (
                    <span
                      key={pin}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#060608] px-3.5 py-2 text-xs font-bold text-zinc-200"
                    >
                      <MapPin className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                      <span>PIN: {pin}</span>
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-zinc-400">
                  Have a nearby Jaipur pin code? Our dispatch network covers surrounding roads and sectors across {hub.zoneDirection}.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6">
                <h2 className="flex items-center gap-2 text-sm font-extrabold text-white">
                  <Truck className="h-4 w-4 text-orange-400" aria-hidden="true" />
                  <span>Key Delivery Points in {hub.name}</span>
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {landmarkList.map((point) => (
                    <span
                      key={point}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#060608] px-3 py-2 text-xs font-medium text-zinc-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                      <span>{point}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Curated Hub-Specific Top Stock (Prevents 22x Full-Catalog Duplication) */}
        <section
          aria-labelledby="hub-featured-heading"
          className="border-b border-zinc-900 bg-[#060608] py-12 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                  Ready for {hub.name} ({hub.pinCodes[0]}) Dispatch
                </p>
                <h2
                  id="hub-featured-heading"
                  className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl"
                >
                  Popular Vapes &amp; Pods Ordered in {hub.name}
                </h2>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Featured QR-verified stock with same-day delivery across {hub.landmarks}.
                </p>
              </div>
              <Link
                href="/"
                className="text-xs font-bold text-orange-400 hover:text-orange-300"
              >
                Browse Full {catalogProducts.length}-Item Storefront &rsaquo;
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {featuredHubProducts.map((product) => (
                <ProductGridCard key={product.slug} product={product} />
              ))}
            </div>

            {/* Category Directory Links for this Hub */}
            <div className="mt-8 rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
              <p className="text-xs font-extrabold tracking-wider text-zinc-300 uppercase">
                Shop All Categories Available for {hub.name} Delivery
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {categoryHubs.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    className="rounded-xl border border-zinc-800 bg-[#060608] px-3.5 py-2 text-xs font-bold text-zinc-200 transition hover:border-orange-500/45 hover:text-orange-400"
                  >
                    {cat.category} &rsaquo;
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Location FAQs & Nearby Hubs */}
        <section
          aria-labelledby="hub-faq-heading"
          className="border-b border-zinc-900 bg-[#07070A] py-12 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 sm:p-8 lg:col-span-8">
                <h2
                  id="hub-faq-heading"
                  className="text-xl font-extrabold text-white sm:text-2xl"
                >
                  Frequently Asked Questions about Vape Delivery in {hub.name}
                </h2>
                <div className="mt-5 space-y-5">
                  <div>
                    <h3 className="text-sm font-bold text-orange-400">
                      How fast can I get vape delivery in {hub.name}?
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      Our Jaipur dispatch network serves {hub.landmarks} ({hub.pinCodes.join(", ")}) with same-day express courier delivery after WhatsApp confirmation.
                    </p>
                  </div>
                  <div className="border-t border-zinc-800/80 pt-4">
                    <h3 className="text-sm font-bold text-orange-400">
                      Are products delivered to {hub.name} 100% authentic?
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      Yes! Every device features a manufacturer scratch-and-verify security hologram QR code that can be authenticated directly on official brand portals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4">
                <h2 className="text-lg font-extrabold text-white">
                  Nearby Jaipur Express Hubs
                </h2>
                <div className="mt-4 space-y-2.5">
                  {nearbyHubs.map((near) => (
                    <Link
                      key={near.slug}
                      href={`/locations/${near.slug}`}
                      className="flex items-center justify-between rounded-xl border border-zinc-800/90 bg-[#0B0B10] px-4 py-3 text-xs transition hover:border-orange-500/50"
                    >
                      <span className="font-bold text-white">
                        {near.name} ({near.pinCodes[0]})
                      </span>
                      <span className="font-semibold text-orange-400">Explore &rsaquo;</span>
                    </Link>
                  ))}
                  <Link
                    href="/locations"
                    className="inline-block pt-2 text-xs font-bold text-orange-400 hover:text-orange-300"
                  >
                    View All {jaipurHubs.length} Jaipur Hubs &rsaquo;
                  </Link>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-4">
                    <Link
                      href="/categories/disposable-vapes-jaipur"
                      className="rounded-lg border border-zinc-800 bg-[#060608] px-2.5 py-1 text-[11px] font-semibold text-zinc-300 hover:border-orange-500/45 hover:text-orange-400"
                    >
                      Disposables
                    </Link>
                    <Link
                      href="/categories/pod-systems-jaipur"
                      className="rounded-lg border border-zinc-800 bg-[#060608] px-2.5 py-1 text-[11px] font-semibold text-zinc-300 hover:border-orange-500/45 hover:text-orange-400"
                    >
                      Pod Kits
                    </Link>
                    <Link
                      href="/verify"
                      className="rounded-lg border border-zinc-800 bg-[#060608] px-2.5 py-1 text-[11px] font-semibold text-zinc-300 hover:border-orange-500/45 hover:text-orange-400"
                    >
                      QR Verify
                    </Link>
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
