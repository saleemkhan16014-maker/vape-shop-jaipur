import type { Metadata } from "next";
import Link from "next/link";
import type { Graph } from "schema-dts";
import { AlertTriangle, CheckCircle2, MessageCircle, QrCode, ShieldCheck } from "lucide-react";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";

const canonical = buildAbsoluteUrl("/verify");
const pageTitle = "Verify Original Vapes in Jaipur — QR Code & Elf Bar Check";
const pageDescription =
  "Learn how to verify 100% genuine Elf Bar, Lost Mary, iGET, Uwell Caliburn, Vaporesso, VOOPOO & Geekvape products in Jaipur using official QR security codes.";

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
        alt: "Verify Authentic Vapes at Vape Shop Jaipur",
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

const brandVerificationSteps = [
  {
    brand: "Elf Bar (ELFBAR)",
    portal: "elfbar.com/verify",
    brandSlug: "elfbar-jaipur",
    note: "Scratch the laser hologram sticker on the side of the box and scan the QR code or enter the security digits at elfbar.com/verify.",
  },
  {
    brand: "Lost Mary",
    portal: "lostmary.com/verify",
    brandSlug: "lost-mary-jaipur",
    note: "Verify the anti-counterfeit sticker at lostmary.com/verify and confirm that the device shows as a 1st-time official check.",
  },
  {
    brand: "iGET",
    portal: "igetvape.com",
    brandSlug: "iget-jaipur",
    note: "Scan the intact outer hologram QR code on iGET 10000 and Move B50000 boxes directly on igetvape.com.",
  },
  {
    brand: "Uwell Caliburn",
    portal: "myuwell.com",
    brandSlug: "uwell-jaipur",
    note: "Scratch the security strip on Uwell kits or replacement pod packs and validate the serial number on myuwell.com.",
  },
  {
    brand: "Vaporesso",
    portal: "vaporesso.com",
    brandSlug: "vaporesso-jaipur",
    note: "Scan the green/silver holographic QR badge on XROS and Armour G boxes to confirm genuine Vaporesso manufacturing.",
  },
  {
    brand: "VOOPOO & Geekvape",
    portal: "voopoo.com/check & geekvape.com/verify",
    brandSlug: "geekvape-jaipur",
    note: "Use the manufacturer's official verification lookup to validate the 12-digit security number before opening inner seals.",
  },
];

const verifyFaqs = [
  {
    question: "How can I be sure a vape bought from Vape Shop Jaipur is 100% original?",
    answer:
      "Every device dispatched by Vape Shop Jaipur ships in its sealed factory carton with an unscratched manufacturer hologram sticker. You can scan the QR code directly on the brand's official verification domain before opening the inner foil pouch.",
  },
  {
    question: "What does a fake or cloned QR verification sticker look like?",
    answer:
      "Counterfeit devices frequently omit the scratch coating, print blurry QR codes, redirect to suspicious typo domains (instead of official domains like elfbar.com or myuwell.com), or display hundreds of prior verification scans.",
  },
  {
    question: "Does Vape Shop Jaipur verify batches before dispatch?",
    answer:
      "Yes. Our Jaipur inventory team checks factory shrink-wrap, batch codes, and security sticker integrity on every unit prior to same-day plain-box dispatch.",
  },
];

function buildVerifyJsonLd(): Graph {
  const homeUrl = buildAbsoluteUrl("/");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: "Verify Authenticity", item: canonical },
        ],
      },
      {
        "@type": "HowTo",
        name: "How to Verify Authentic Vapes in Jaipur Using Manufacturer QR Codes",
        description: pageDescription,
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Inspect Factory Shrink-Wrap & Hologram Sticker",
            text: "Ensure the outer carton is tight factory-sealed and displays an intact laser hologram sticker with a scratch-off silver layer.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Scratch & Scan the QR Code",
            text: "Gently scratch off the silver coating and scan the QR code with your phone camera, confirming the browser opens the official manufacturer verification domain.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Confirm 1st-Time Verification Result",
            text: "Verify that the portal confirms your security code as authentic and reports a first-time check matching the model and flavor printed on your box.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: verifyFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

export default function VerifyAuthenticityPage() {
  const whatsappHref = getWhatsappHref(
    "Hello Vape Shop Jaipur, I want to verify stock or ask about QR authenticity on a device."
  );

  return (
    <>
      <JsonLd data={buildVerifyJsonLd()} />
      <main id="main-content" className="bg-[#060608] pb-16">
        <section
          aria-labelledby="verify-h1"
          className="border-b border-zinc-900 bg-[#060608] pt-6 pb-12"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
              <Link href="/" className="hover:text-orange-400">
                Home
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span className="font-semibold text-orange-400">QR Verification Guide</span>
            </nav>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1.5 text-xs font-bold text-orange-400">
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              <span>100% Zero-Counterfeit Standard • Vape Shop Jaipur</span>
            </p>

            <h1
              id="verify-h1"
              className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl"
            >
              How to Verify Original Vapes in{" "}
              <span className="text-orange-500">Jaipur</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Every disposable vape, pod kit, nicotine salt, and replacement coil pack supplied by{" "}
              <Link href="/" className="font-semibold text-orange-400 hover:underline">
                Vape Shop Jaipur
              </Link>{" "}
              arrives factory-sealed with an unscratched manufacturer QR security sticker. Follow this 3-step check to authenticate your Elf Bar, Lost Mary, iGET, Uwell, Vaporesso, or Geekvape device before first use.
            </p>

            {/* 3 Steps */}
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
                <p className="text-xs font-black tracking-widest text-orange-400 uppercase">Step 01</p>
                <h2 className="mt-2 text-base font-extrabold text-white">
                  Inspect Outer Seal &amp; Hologram
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Confirm tight factory shrink-wrap, crisp batch printing, and an unscratched holographic security label on the box.
                </p>
              </article>
              <article className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
                <p className="text-xs font-black tracking-widest text-orange-400 uppercase">Step 02</p>
                <h2 className="mt-2 text-base font-extrabold text-white">
                  Scratch &amp; Scan Official QR
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Scratch the silver coating and scan with your smartphone camera. Verify the URL matches the official brand domain.
                </p>
              </article>
              <article className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
                <p className="text-xs font-black tracking-widest text-orange-400 uppercase">Step 03</p>
                <h2 className="mt-2 text-base font-extrabold text-white">
                  Confirm 1st-Time Query
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Original stock returns a 1st-time verification message matching the product flavor and batch ID on the packaging.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Official Brand Portals */}
        <section className="border-b border-zinc-900 bg-[#07070A] py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Brand-by-Brand QR Verification Portals
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {brandVerificationSteps.map((item) => (
                <article
                  key={item.brand}
                  className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-white">{item.brand}</h3>
                    <span className="rounded-md border border-orange-500/35 bg-orange-500/10 px-2.5 py-0.5 text-[11px] font-bold text-orange-400">
                      {item.portal}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.note}</p>
                  <Link
                    href={`/brands/${item.brandSlug}`}
                    className="mt-3 inline-block text-xs font-bold text-orange-400 hover:underline"
                  >
                    Shop Genuine {item.brand} in Jaipur &rsaquo;
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-orange-500/35 bg-[#0C0C12] p-5">
              <p className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                <span>
                  <strong className="text-white">Warning against counterfeit clones:</strong> If a seller refuses to let you verify the QR seal or offers suspiciously cheap unsealed bars, do not inhale the product. Always order sealed QR-verified units from trusted Jaipur stockists.
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* FAQs + CTA */}
        <section className="bg-[#060608] pt-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-white">
              Authenticity Verification FAQs
            </h2>
            <div className="mt-6 space-y-4">
              {verifyFaqs.map((faq) => (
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

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-orange-400" aria-hidden="true" />
                <p className="text-sm font-bold text-white">
                  Ready to order QR-verified vapes in Jaipur with same-day delivery?
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/categories/disposable-vapes-jaipur"
                  className="rounded-xl border border-zinc-800 bg-[#121218] px-4 py-2.5 text-xs font-bold text-zinc-200 hover:border-orange-500/45"
                >
                  Browse Catalog
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-extrabold text-black transition hover:bg-orange-400"
                >
                  <MessageCircle className="h-4 w-4 fill-black" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
