import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Graph } from "schema-dts";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  EyeOff,
  MapPin,
  MessageCircle,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import {
  catalogProducts,
  formatInr,
  getSavingsAmount,
} from "@/config/catalog";
import { getHubBySlug, jaipurHubs } from "@/config/jaipur";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";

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
  const title = `Vape Shop in ${hub.name}, Jaipur (${hub.pinCodes[0]})`;
  const description = `Order QR-verified disposable vapes, pod systems & e-liquids in ${hub.name}, Jaipur (${hub.pinCodes.join(
    ", "
  )}). Same-day discreet delivery near ${hub.landmarks}. Strictly 18+.`;

  return {
    title,
    description,
    ...(canonical
      ? {
          alternates: {
            canonical,
          },
        }
      : {}),
    openGraph: {
      title: `${title} | Vape Shop Jaipur`,
      description,
      type: "website",
      locale: siteConfig.locale,
      ...(canonical ? { url: canonical } : {}),
      images: [
        {
          url: siteConfig.ogImagePath,
          width: 1200,
          height: 630,
          alt: `Vape Shop Jaipur — ${hub.name} Express Delivery Hub`,
        },
      ],
    },
  };
}

function buildLocationJsonLd(hub: NonNullable<ReturnType<typeof getHubBySlug>>): Graph {
  const baseId = siteConfig.siteUrl ?? "urn:vape-shop-jaipur";
  const orgId = `${baseId}#organization`;
  const homeUrl = buildAbsoluteUrl("/");
  const locationUrl = buildAbsoluteUrl(`/locations/${hub.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Vape Shop Jaipur",
            ...(homeUrl ? { item: homeUrl } : {}),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Jaipur Delivery Hubs",
            ...(homeUrl ? { item: `${homeUrl}#locations` } : {}),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${hub.name}, Jaipur`,
            ...(locationUrl ? { item: locationUrl } : {}),
          },
        ],
      },
      {
        "@type": "Store",
        "@id": `${baseId}#hub-${hub.slug}`,
        name: `Vape Shop Jaipur — ${hub.name} Express Hub`,
        description: hub.localGuide,
        parentOrganization: { "@id": orgId },
        ...(locationUrl ? { url: locationUrl } : {}),
        areaServed: {
          "@type": "Place",
          name: `${hub.name}, Jaipur, Rajasthan`,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Jaipur",
            addressRegion: "RJ",
            postalCode: hub.pinCodes[0],
            addressCountry: "IN",
          },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `Does Vape Shop Jaipur deliver to ${hub.name} (${hub.pinCodes[0]})?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, Vape Shop Jaipur provides same-day express dispatch across ${hub.name} including ${hub.landmarks} (${hub.pinCodes.join(
                ", "
              )}) for verified 18+ adult buyers.`,
            },
          },
          {
            "@type": "Question",
            name: `Are vapes delivered in ${hub.name} QR-verified and discreetly packed?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes. Every order delivered to ${hub.name}, Jaipur ships factory-sealed with official manufacturer scratch-and-scan QR codes inside plain, tamper-evident unbranded packaging.`,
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

  const topProducts = catalogProducts.slice(0, 8);
  const nearbyHubs = hub.nearbySlugs
    .map((s) => getHubBySlug(s))
    .filter((h): h is NonNullable<typeof h> => Boolean(h));

  const whatsappHref = getWhatsappHref(
    `Hello Vape Shop Jaipur, I want same-day delivery in ${hub.name} (${hub.pinCodes[0]}). Please share available stock.`
  );

  return (
    <>
      <JsonLd data={buildLocationJsonLd(hub)} />
      <main id="main-content" className="bg-[#060608] pb-16">
        {/* Breadcrumb */}
        <div className="border-b border-zinc-900 bg-[#08080C] py-3.5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-zinc-400">
              <Link href="/" className="hover:text-orange-400">
                Vape Shop Jaipur
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <Link href="/#locations" className="hover:text-orange-400">
                Jaipur Locations
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span className="font-semibold text-orange-400">
                {hub.name} ({hub.pinCodes[0]})
              </span>
            </nav>

            <p className="inline-flex items-center gap-2 text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
              <span className="font-semibold text-zinc-200">{hub.zoneDirection}</span>
              <span aria-hidden="true">•</span>
              <span>Pin {hub.pinCodes.join(", ")}</span>
            </p>
          </div>
        </div>

        {/* Hero Intro */}
        <section
          aria-labelledby="location-h1"
          className="border-b border-zinc-900 bg-[#060608] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1.5 text-xs font-bold text-orange-400">
              <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
              <span>{hub.dispatchWindow}</span>
              <span>•</span>
              <span>Pin {hub.pinCodes.join(", ")}</span>
            </p>

            <h1
              id="location-h1"
              className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl"
            >
              Vape Shop in {hub.name},{" "}
              <span className="text-orange-500">Jaipur</span>
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {hub.localGuide}
            </p>

            <p className="mt-3 text-xs text-zinc-400 sm:text-sm">
              <strong className="text-zinc-200">Areas Covered:</strong> {hub.landmarks}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-extrabold text-black transition hover:bg-orange-400"
              >
                <MessageCircle className="h-4 w-4 fill-black" aria-hidden="true" />
                <span>Order on WhatsApp ({hub.name})</span>
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0D0D13] px-5 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-orange-500/50 hover:text-white"
              >
                <span>Back to All 52 Products</span>
                <ArrowRight className="h-4 w-4 text-orange-400" aria-hidden="true" />
              </Link>
            </div>

            {/* 3 Local Trust Cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
                <QrCode className="h-5 w-5 text-orange-400" aria-hidden="true" />
                <h2 className="mt-3 text-base font-bold text-white">
                  100% QR-Verified in {hub.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Every device delivered to {hub.pinCodes.join(", ")} carries the official brand hologram scratch code.
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
                <Clock className="h-5 w-5 text-orange-400" aria-hidden="true" />
                <h2 className="mt-3 text-base font-bold text-white">
                  Same-Day Dispatch ({hub.zoneDirection})
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Local Jaipur dispatch serving {hub.landmarks} without multi-day waiting.
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
                <EyeOff className="h-5 w-5 text-orange-400" aria-hidden="true" />
                <h2 className="mt-3 text-base font-bold text-white">
                  Discreet Tamper-Proof Box
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Plain, unbranded outer packaging with mandatory 18+ age verification at delivery.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bestsellers for this Jaipur Hub */}
        <section
          aria-labelledby="hub-bestsellers-heading"
          className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                In Stock for {hub.name}, Jaipur
              </p>
              <h2
                id="hub-bestsellers-heading"
                className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Popular Vapes &amp; Pod Kits in {hub.name}
              </h2>
            </div>
            <Link href="/#products" className="text-xs font-bold text-orange-400 hover:text-orange-300">
              View All 52 &rsaquo;
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {topProducts.map((product) => {
              const savings = getSavingsAmount(product);
              const prodWa = getWhatsappHref(
                `Hello Vape Shop Jaipur, I want to order ${product.name} (${formatInr(
                  product.price
                )}) for delivery in ${hub.name} (${hub.pinCodes[0]}).`
              );
              return (
                <article
                  key={product.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-2.5 transition hover:border-orange-500/50 sm:p-3.5"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative block aspect-square overflow-hidden rounded-xl bg-[#060608]"
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {savings > 0 && (
                      <span className="absolute top-2 left-2 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-extrabold text-black sm:top-3 sm:left-3 sm:px-3 sm:py-1">
                        Save {formatInr(savings)}
                      </span>
                    )}
                    <span className="absolute top-2 right-2 max-w-[44%] truncate rounded-full border border-zinc-700 bg-black/80 px-2 py-0.5 text-[9px] font-bold text-zinc-200 uppercase sm:top-3 sm:right-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                      {product.brand}
                    </span>
                  </Link>
                  <div className="mt-2.5 flex flex-1 flex-col justify-between sm:mt-3.5">
                    <div>
                      <h3 className="truncate text-xs font-bold text-white group-hover:text-orange-400 sm:text-sm">
                        <Link href={`/products/${product.slug}`}>{product.name}</Link>
                      </h3>
                      <div className="mt-1 flex flex-wrap items-baseline gap-1.5 sm:mt-1.5 sm:gap-2">
                        <span className="text-base font-extrabold text-orange-500 sm:text-lg">
                          {formatInr(product.price)}
                        </span>
                        <span className="text-[11px] text-zinc-500 line-through sm:text-xs">
                          {formatInr(product.comparePrice)}
                        </span>
                      </div>
                    </div>
                    <a
                      href={prodWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-orange-500 px-3 py-2 text-[11px] font-extrabold text-black transition hover:bg-orange-400 sm:mt-3.5 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
                    >
                      <MessageCircle className="h-3 w-3 shrink-0 fill-black sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Local FAQs & Nearby Jaipur Hubs */}
        <section
          aria-labelledby="nearby-hubs-heading"
          className="mx-auto mt-14 max-w-7xl border-t border-zinc-900 px-4 pt-12 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                {hub.name} Delivery FAQs
              </h2>
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                    <CheckCircle2 className="h-4 w-4 text-orange-400" aria-hidden="true" />
                    <span>Does Vape Shop Jaipur deliver to {hub.name} ({hub.pinCodes[0]})?</span>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    Yes, we cover {hub.landmarks} ({hub.pinCodes.join(", ")}) with same-day express dispatch for verified 18+ buyers.
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                    <ShieldCheck className="h-4 w-4 text-orange-400" aria-hidden="true" />
                    <span>Are devices delivered in {hub.name} QR-verified and discreet?</span>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    Every order arrives factory-sealed with official manufacturer scratch-off QR codes inside plain, tamper-evident packaging.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 id="nearby-hubs-heading" className="text-xl font-extrabold text-white sm:text-2xl">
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
                      Vape Shop {near.name}, Jaipur ({near.pinCodes[0]})
                    </span>
                    <span className="font-semibold text-orange-400">View Hub &rsaquo;</span>
                  </Link>
                ))}
                <Link
                  href="/#locations"
                  className="inline-flex items-center gap-1.5 pt-2 text-xs font-bold text-orange-400 hover:text-orange-300"
                >
                  <span>All 12 Jaipur Hubs on Main Storefront</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
