import type { Metadata } from "next";
import Link from "next/link";
import type { Graph } from "schema-dts";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { jaipurHubs } from "@/config/jaipur";
import { JsonLd } from "@/components/seo/JsonLd";

const canonical = buildAbsoluteUrl("/contact");
const pageTitle = "Contact Us — WhatsApp & Jaipur Support";
const pageDescription =
  "Contact Vape Shop Jaipur on WhatsApp (+91 74045 63603) for instant stock inquiries, QR verification support, and same-day dispatch across Jaipur. Strictly 18+.";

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
        alt: "Contact Vape Shop Jaipur — WhatsApp & Express Delivery Support",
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

function buildContactJsonLd(): Graph {
  const homeUrl = buildAbsoluteUrl("/");
  const baseId = siteConfig.siteUrl;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: "Contact", item: canonical },
        ],
      },
      {
        "@type": "ContactPage",
        name: pageTitle,
        description: pageDescription,
        url: canonical,
        mainEntity: { "@id": `${baseId}#organization` },
      },
    ],
  };
}

export default function ContactPage() {
  const whatsappHref = getWhatsappHref();

  return (
    <>
      <JsonLd data={buildContactJsonLd()} />
      <main id="main-content" className="bg-[#060608] pb-16">
        <section
          aria-labelledby="contact-h1"
          className="mx-auto max-w-5xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-12"
        >
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
            <Link href="/" className="hover:text-orange-400">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-zinc-200">Contact</span>
          </nav>

          <h1
            id="contact-h1"
            className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Contact <span className="text-orange-500">Vape Shop Jaipur</span>
          </h1>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Fastest way to reach us is WhatsApp — instant replies during business hours.
          </p>

          {/* 2-Card Contact Layout (Matches Template Screenshot 11) */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Call or WhatsApp Card */}
            <article className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 sm:p-8">
              <h2 className="text-lg font-extrabold text-white">Call or WhatsApp</h2>
              <p className="mt-3 text-lg font-bold text-zinc-200">
                {siteConfig.whatsappDisplay}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Confirm live Jaipur stock, pod compatibility, and same-day dispatch timing.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orange-glow-btn inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-extrabold text-black transition hover:bg-orange-400"
                >
                  <MessageCircle className="h-4 w-4 fill-black" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={siteConfig.telHref}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#121218] px-5 py-2.5 text-xs font-bold text-zinc-200 transition hover:border-orange-500/50 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                  <span>Call now</span>
                </a>
              </div>
            </article>

            {/* Jaipur Service Coverage Card */}
            <article className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 sm:p-8">
              <h2 className="text-lg font-extrabold text-white">
                Jaipur Express Coverage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Serving Jaipur, Rajasthan, India (All 302xxx Pin Codes)
              </p>
              <p className="mt-1.5 text-xs text-zinc-400">
                Hours: {siteConfig.serviceHours} • Strictly 18+ Verification
              </p>
              {siteConfig.contactEmail && (
                <p className="mt-2 text-xs text-zinc-300">
                  Email:{" "}
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="font-semibold text-orange-400 hover:underline"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </p>
              )}

              <div className="mt-6">
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-2 text-xs font-bold text-orange-400 hover:text-orange-300"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Explore All {jaipurHubs.length} Jaipur Hubs &rsaquo;</span>
                </Link>
              </div>
            </article>
          </div>

          {/* Jaipur Order Process & Support Information */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
              <h2 className="text-sm font-extrabold text-white">
                1. Confirm Stock on WhatsApp
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Message {siteConfig.whatsappDisplay} with the device name, flavor, or pod resistance you want. Our Jaipur support team confirms live stock availability and same-day dispatch timing.
              </p>
            </article>
            <article className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
              <h2 className="text-sm font-extrabold text-white">
                2. QR Authenticity &amp; Plain Packing
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                All products from Elf Bar, Lost Mary, Uwell Caliburn, Vaporesso, Geekvape, VOOPOO, Nasty, and Pod Salt are dispatched factory-sealed in plain, unbranded tamper-evident packaging.
              </p>
            </article>
            <article className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
              <h2 className="text-sm font-extrabold text-white">
                3. Same-Day Jaipur Delivery (18+)
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                We deliver across Malviya Nagar, Vaishali Nagar, C-Scheme, Raja Park, Mansarovar, Bani Park, MI Road, Civil Lines, Tonk Road, Jagatpura, Pratap Nagar, and Vidyadhar Nagar (all Jaipur 302xxx pin codes) with mandatory 18+ age verification upon doorstep delivery.
              </p>
            </article>
          </div>

          <div className="mt-6 rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5 text-xs leading-relaxed text-zinc-400">
            <p>
              <strong className="text-zinc-200">Support Note:</strong> For replacement coil sizing, nicotine strength guidance, or bulk stock checks across Jaipur, contact our desk directly on WhatsApp or visit our <Link href="/blog" className="font-semibold text-orange-400 hover:underline">Jaipur Buying Guides</Link>.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
