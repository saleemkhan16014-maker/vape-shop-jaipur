import type { Metadata } from "next";
import Link from "next/link";
import type { Graph } from "schema-dts";
import {
  CheckCircle2,
  Clock,
  EyeOff,
  MapPin,
  MessageCircle,
  QrCode,
  Zap,
} from "lucide-react";
import { jaipurHubs, jaipurPinCodeMap } from "@/config/jaipur";
import { categoryHubs } from "@/config/taxonomy";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";

const canonical = buildAbsoluteUrl("/locations");
const pageTitle = "Jaipur Delivery Zones & 302xxx Pin Codes";
const pageDescription = `Explore ${jaipurHubs.length} Jaipur express delivery zones served by Vape Shop Jaipur across Malviya Nagar, Vaishali Nagar, C-Scheme, Raja Park, Mansarovar & 302xxx pin codes. 18+.`;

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
        alt: "Vape Shop Jaipur — Express Delivery Hubs Across Jaipur",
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

const deliveryBenefits = [
  {
    icon: Clock,
    title: "Same-Day Dispatch",
    body: "Direct local courier dispatch across South, West, Central, East, and North Jaipur zones.",
  },
  {
    icon: QrCode,
    title: "100% Genuine QR",
    body: "Every sealed device carries an uncompromised manufacturer scratch code verifiable on official brand sites.",
  },
  {
    icon: EyeOff,
    title: "100% Discrete Packing",
    body: "Zero outer product labels or mentions. Plain tamper-sealed packaging for complete privacy across Jaipur.",
  },
  {
    icon: Zap,
    title: "Live Stock Support",
    body: "Real-time flavor, puff count, and pod compatibility confirmed via WhatsApp before dispatch.",
  },
];

const locationFaqs = [
  {
    question: "How do I place an express order for my Jaipur location?",
    answer:
      "Click any Order on WhatsApp button, share your preferred device, flavor, and Jaipur delivery pin code. Our dispatch coordinator confirms live stock and assigns same-day courier fulfillment.",
  },
  {
    question: "What if my specific Jaipur pincode is not listed?",
    answer:
      "We serve all 302xxx Jaipur metro pin codes across city and suburban corridors. Message us on WhatsApp (+91 74045 63603) to confirm exact dispatch coverage for your address.",
  },
  {
    question: "What payment and verification steps apply for Jaipur deliveries?",
    answer:
      "We confirm live stock on WhatsApp, support secure digital payment options upon confirmation, and require 18+ age verification at doorstep delivery.",
  },
];

function buildLocationsJsonLd(): Graph {
  const homeUrl = buildAbsoluteUrl("/");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Jaipur Locations",
            item: canonical,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Vape Shop Jaipur Express Delivery Hubs",
        itemListElement: jaipurHubs.map((hub, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `Vape Shop ${hub.name}, Jaipur (${hub.pinCodes[0]})`,
          url: buildAbsoluteUrl(`/locations/${hub.slug}`),
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: locationFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

export default function LocationsIndexPage() {
  const conciergeHref = getWhatsappHref();

  return (
    <>
      <JsonLd data={buildLocationsJsonLd()} />
      <main id="main-content" className="bg-[#060608]">
        {/* Top Breadcrumb & Header */}
        <section
          aria-labelledby="locations-page-h1"
          className="border-b border-zinc-900 bg-[#060608] pt-6 pb-14 sm:pb-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
              <Link href="/" className="hover:text-orange-400">
                &larr; Home
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span className="font-semibold text-orange-400">Jaipur Locations</span>
            </nav>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#0D0D13] px-3.5 py-1.5 text-xs font-semibold text-zinc-200">
              <MapPin className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
              <span>Local Express Hub Network</span>
              <span className="text-zinc-600" aria-hidden="true">•</span>
              <span className="text-orange-400">
                {jaipurHubs.length} Active Jaipur Corridors
              </span>
            </p>

            <h1
              id="locations-page-h1"
              className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl"
            >
              Jaipur Express Vape{" "}
              <span className="text-orange-500">
                Delivery Zones &amp; Pin Codes
              </span>
            </h1>

            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              <Link href="/" className="font-semibold text-orange-400 hover:underline">
                Vape Shop Jaipur
              </Link>{" "}
              operates dedicated same-day local dispatch across {jaipurHubs.length} primary Jaipur zones covering pin codes 302001–302039. Select your neighborhood below to view landmarks, pin codes, and ready stock.
            </p>

            {/* 12 Neighborhood Cards Grid */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {jaipurHubs.map((hub) => {
                const hubWaHref = getWhatsappHref(
                  `Hello Vape Shop Jaipur, I want to order for same-day delivery in ${hub.name} (${hub.pinCodes[0]}).`
                );
                return (
                  <article
                    key={hub.slug}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 transition hover:border-orange-500/50"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="text-xl font-extrabold text-white">
                            {hub.name}
                          </h2>
                          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-orange-400">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{hub.zoneDirection} Hub</span>
                          </p>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-orange-500/35 bg-orange-500/10 px-2.5 py-1 text-[11px] font-bold text-orange-400">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          <span>Same-Day</span>
                        </span>
                      </div>

                      <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-zinc-400">
                        {hub.localGuide}
                      </p>

                      <div className="mt-4">
                        <p className="text-[10px] font-extrabold tracking-widest text-zinc-500 uppercase">
                          Pincodes Covered:
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {hub.pinCodes.map((pin) => (
                            <span
                              key={pin}
                              className="rounded-md border border-zinc-800 bg-[#060608] px-2.5 py-1 text-[11px] font-semibold text-zinc-200"
                            >
                              {pin}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4">
                        <p className="text-[10px] font-extrabold tracking-widest text-zinc-500 uppercase">
                          Key Areas:
                        </p>
                        <p className="mt-1 text-xs text-zinc-400">{hub.landmarks}</p>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center gap-2.5">
                      <Link
                        href={`/locations/${hub.slug}`}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-[#121219] px-4 py-2.5 text-xs font-bold text-white transition hover:border-orange-500/50 hover:text-orange-400"
                      >
                        <span>Explore Hub</span>
                        <span aria-hidden="true">&rsaquo;</span>
                      </Link>
                      <a
                        href={hubWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Order on WhatsApp for ${hub.name}, Jaipur`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-black transition hover:bg-orange-400"
                      >
                        <MessageCircle className="h-4 w-4 fill-black" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Jaipur 302xxx Pin Code Coverage Table & Category Links */}
        <section
          aria-labelledby="pincode-directory-heading"
          className="border-b border-zinc-900 bg-[#060608] py-12 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                  Verified 302xxx Serviceability
                </p>
                <h2
                  id="pincode-directory-heading"
                  className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl"
                >
                  Jaipur Pin Codes Covered for Same-Day Dispatch
                </h2>
              </div>
              <Link
                href="/"
                className="text-xs font-bold text-orange-400 hover:text-orange-300"
              >
                Browse Full Product Storefront &rsaquo;
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {Object.entries(jaipurPinCodeMap).map(([pin, area]) => (
                <div
                  key={pin}
                  className="rounded-xl border border-zinc-800/90 bg-[#0B0B10] px-4 py-3"
                >
                  <p className="text-xs font-extrabold text-orange-400">PIN {pin}</p>
                  <p className="mt-1 text-xs text-zinc-300">{area}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {categoryHubs.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="rounded-xl border border-zinc-800 bg-[#0D0D13] px-4 py-2 text-xs font-bold text-zinc-200 transition hover:border-orange-500/45 hover:text-orange-400"
                >
                  {cat.category} &rsaquo;
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why Jaipur Chooses Our Express Delivery Network */}
        <section
          aria-labelledby="network-why-heading"
          className="border-b border-zinc-900 bg-[#07070B] py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-zinc-800/90 bg-[#0B0B10] p-6 sm:p-10">
              <h2
                id="network-why-heading"
                className="text-center text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Why Jaipur Chooses Our{" "}
                <span className="text-orange-500">Express Delivery Network</span>
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {deliveryBenefits.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.title}
                      className="rounded-2xl border border-zinc-800/80 bg-[#08080D] p-5"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-sm font-bold text-white">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {item.body}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Jaipur Delivery FAQs */}
        <section
          aria-labelledby="locations-faq-heading"
          className="border-b border-zinc-900 bg-[#060608] py-14"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2
                id="locations-faq-heading"
                className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Frequently Asked Questions About{" "}
                <span className="text-orange-500">Jaipur Vape Delivery</span>
              </h2>
              <p className="mt-2 text-xs text-zinc-400 sm:text-sm">
                Clear, straightforward answers for Jaipur customers.
              </p>
            </div>

            <div className="mt-8 space-y-3.5">
              {locationFaqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-orange-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Concierge Strip */}
        <section className="bg-[#0A0A0E] py-6">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/10 text-orange-400">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Looking for a specific device, puff count, or flavor in Jaipur?
                </p>
                <p className="text-xs text-zinc-400">
                  Our Jaipur concierge responds within minutes on WhatsApp with stock confirmation and dispatch details.
                </p>
              </div>
            </div>
            <a
              href={conciergeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="orange-glow-btn inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-extrabold text-black transition hover:bg-orange-400"
            >
              <MessageCircle className="h-3.5 w-3.5 fill-black" aria-hidden="true" />
              <span>Chat with Jaipur Concierge</span>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
