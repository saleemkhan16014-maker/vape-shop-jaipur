import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Graph } from "schema-dts";
import {
  CheckCircle2,
  Clock,
  EyeOff,
  MapPin,
  MessageCircle,
  QrCode,
} from "lucide-react";
import {
  catalogProducts,
  formatInr,
  getDiscountPercent,
  getProductBySlug,
  getRelatedProducts,
  getSavingsAmount,
} from "@/config/catalog";
import { getBrandSlug, getCategorySlug } from "@/config/taxonomy";
import { jaipurHubs } from "@/config/jaipur";
import { buildAbsoluteUrl, getWhatsappHref, siteConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ReviewsSection } from "@/components/sections/ReviewsSection";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return catalogProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonical = buildAbsoluteUrl(`/products/${product.slug}`);
  const title =
    product.name.length > 44 ? product.name : `${product.name} in Jaipur`;
  const description = `${product.name} (${product.capacityLabel}) at ${formatInr(
    product.price
  )}. QR-verified authentic stock with same-day Jaipur dispatch. Strictly 18+.`;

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
          url: product.image,
          alt: product.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Vape Shop Jaipur`,
      description,
      images: [product.image],
    },
  };
}

function getProductFaqs(product: NonNullable<ReturnType<typeof getProductBySlug>>) {
  return [
    {
      question: `Is ${product.name} available for same-day delivery in Jaipur?`,
      answer: `Yes. ${product.name} (${formatInr(
        product.price
      )}) is stocked for same-day discreet delivery across Jaipur 302xxx pin codes including Malviya Nagar, Vaishali Nagar, C-Scheme, Raja Park, and Mansarovar for 18+ verified buyers.`,
    },
    {
      question: `How do I verify that my ${product.brand} ${product.name} is 100% original?`,
      answer: `Every ${product.brand} unit ships factory-sealed with an unscratched hologram security sticker. Scan the QR code on the official ${product.brand} verification portal before breaking the inner seal.`,
    },
    {
      question: `What packaging is used when delivering ${product.name} in Jaipur?`,
      answer: `All orders from Vape Shop Jaipur arrive in unbranded, tamper-evident plain outer boxes with zero external product markings or store branding.`,
    },
  ];
}

function buildProductJsonLd(
  product: NonNullable<ReturnType<typeof getProductBySlug>>
): Graph {
  const productUrl = buildAbsoluteUrl(`/products/${product.slug}`);
  const homeUrl = buildAbsoluteUrl("/");
  const categoryUrl = buildAbsoluteUrl(`/categories/${getCategorySlug(product.category)}`);
  const sku = `VSJ-${String(product.rank).padStart(3, "0")}`;
  const productFaqs = getProductFaqs(product);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            ...(homeUrl ? { item: homeUrl } : {}),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: product.category,
            ...(categoryUrl ? { item: categoryUrl } : {}),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            ...(productUrl ? { item: productUrl } : {}),
          },
        ],
      },
      {
        "@type": "Product",
        name: product.name,
        sku,
        mpn: sku,
        description: product.overview,
        category: product.category,
        brand: {
          "@type": "Brand",
          name: product.brand,
        },
        ...(productUrl ? { url: productUrl } : {}),
        ...(siteConfig.siteUrl
          ? { image: [`${siteConfig.siteUrl}${product.image}`] }
          : {}),
        additionalProperty: product.specs.map((spec) => ({
          "@type": "PropertyValue" as const,
          name: spec.label,
          value: spec.value,
        })),
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: product.price,
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@id": `${siteConfig.siteUrl}#organization` },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingRate: {
              "@type": "MonetaryAmount",
              value: 0,
              currency: "INR",
            },
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "IN",
              addressRegion: "RJ",
            },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              handlingTime: {
                "@type": "QuantitativeValue",
                minValue: 0,
                maxValue: 0,
                unitCode: "DAY",
              },
              transitTime: {
                "@type": "QuantitativeValue",
                minValue: 0,
                maxValue: 1,
                unitCode: "DAY",
              },
            },
          },
          hasMerchantReturnPolicy: {
            "@type": "MerchantReturnPolicy",
            applicableCountry: "IN",
            returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
          },
          ...(productUrl ? { url: productUrl } : {}),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: productFaqs.map((faq) => ({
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

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const savings = getSavingsAmount(product);
  const discountPercent = getDiscountPercent(product);
  const relatedProducts = getRelatedProducts(product.slug, 4);
  const brandSlug = getBrandSlug(product.brand);
  const categorySlug = getCategorySlug(product.category);
  const whatsappHref = getWhatsappHref(
    `Hello Vape Shop Jaipur, I want to order ${product.name} (${formatInr(
      product.price
    )}) for Jaipur delivery.`
  );

  return (
    <>
      <JsonLd data={buildProductJsonLd(product)} />
      <main id="main-content" className="bg-[#060608] pb-16">
        {/* Top Breadcrumb Bar */}
        <div className="border-b border-zinc-900 bg-[#08080C] py-3.5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-zinc-400">
              <Link href="/" className="hover:text-orange-400">
                Home
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <Link href={`/categories/${categorySlug}`} className="hover:text-orange-400">
                {product.category}
              </Link>
              <span aria-hidden="true">&rsaquo;</span>
              <span className="font-semibold text-orange-400">{product.name}</span>
            </nav>

            <p className="inline-flex items-center gap-2 text-zinc-400">
              <CheckCircle2 className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
              <span className="font-semibold text-zinc-200">Guaranteed Genuine</span>
              <span aria-hidden="true">•</span>
              <span>Same-Day Jaipur Dispatch</span>
            </p>
          </div>
        </div>

        {/* Product Hero Detail Grid */}
        <section
          aria-labelledby="product-title"
          className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Image + 3 Mini Trust Cards */}
            <div className="lg:col-span-5">
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#0B0B10]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.badge && (
                    <span className="w-fit rounded-full bg-orange-500 px-3.5 py-1 text-[11px] font-extrabold text-black uppercase">
                      {product.badge}
                    </span>
                  )}
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-zinc-700/80 bg-black/80 px-3 py-1 text-[11px] font-semibold text-zinc-200 backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
                    In Stock Jaipur
                  </span>
                </div>
                {discountPercent > 0 && (
                  <span className="absolute top-4 right-4 rounded-full border border-orange-500/40 bg-black/85 px-3 py-1 text-[11px] font-bold text-orange-400 backdrop-blur-sm">
                    Save {discountPercent}%
                  </span>
                )}
              </div>

              {/* 3 Trust Cards */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-4 text-center">
                  <QrCode className="mx-auto h-5 w-5 text-orange-400" aria-hidden="true" />
                  <p className="mt-2 text-xs font-bold text-white">QR Scannable</p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">100% Genuine</p>
                </div>
                <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-4 text-center">
                  <Clock className="mx-auto h-5 w-5 text-orange-400" aria-hidden="true" />
                  <p className="mt-2 text-xs font-bold text-white">Same-Day</p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">Express Jaipur</p>
                </div>
                <div className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-4 text-center">
                  <EyeOff className="mx-auto h-5 w-5 text-orange-400" aria-hidden="true" />
                  <p className="mt-2 text-xs font-bold text-white">Discreet Box</p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">Plain Packing</p>
                </div>
              </div>
            </div>

            {/* Right Column: Title, Price Box, CTA, Specs, Overview */}
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                <Link href={`/brands/${brandSlug}`} className="hover:underline">
                  {product.brand}
                </Link>{" "}
                •{" "}
                <Link href={`/categories/${categorySlug}`} className="hover:underline">
                  {product.category}
                </Link>{" "}
                • {product.capacityLabel}
              </p>

              <h1
                id="product-title"
                className="mt-2.5 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl"
              >
                {product.name}
              </h1>

              {/* Confirmed Price Box */}
              <div className="mt-5 rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5">
                <div className="flex flex-wrap items-center gap-3.5">
                  <span className="text-3xl font-extrabold text-orange-500 sm:text-4xl">
                    {formatInr(product.price)}
                  </span>
                  {product.comparePrice && product.comparePrice > product.price && (
                    <span className="text-base font-medium text-zinc-500 line-through">
                      {formatInr(product.comparePrice)}
                    </span>
                  )}
                  {savings > 0 && (
                    <span className="rounded-lg border border-orange-500/35 bg-orange-500/15 px-3 py-1 text-xs font-extrabold text-orange-400">
                      Save {formatInr(savings)} ({discountPercent}% OFF)
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {product.shortDescription}
              </p>

              {/* CTA Buttons */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orange-glow-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-extrabold text-black transition hover:bg-orange-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Order Now on WhatsApp</span>
                </a>
                <Link
                  href="/#locations"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-[#0D0D13] px-5 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-orange-500/45 hover:text-white"
                >
                  <MapPin className="h-4 w-4 text-orange-400" aria-hidden="true" />
                  <span>Check Delivery Zones</span>
                </Link>
              </div>

              {/* Jaipur Express Delivery Box */}
              <div className="mt-4 rounded-xl border border-zinc-800/90 bg-[#0B0B10] p-4 text-xs leading-relaxed text-zinc-400">
                <p>
                  <strong className="text-orange-400">Jaipur Express Dispatch:</strong> Same-day courier options across{" "}
                  {jaipurHubs.slice(0, 6).map((hub, i) => (
                    <span key={hub.slug}>
                      {i > 0 && ", "}
                      <Link href={`/locations/${hub.slug}`} className="text-zinc-200 hover:text-orange-400 hover:underline">
                        {hub.name}
                      </Link>
                    </span>
                  ))}{" "}
                  &amp; all Jaipur 302xxx zones (18+ ID check at delivery).{" "}
                  <Link href="/verify" className="font-semibold text-orange-400 hover:underline">
                    QR Verification Guide &rsaquo;
                  </Link>
                </p>
              </div>

              {/* Highlights Checkmark Grid */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {product.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-2.5 rounded-xl border border-zinc-800/80 bg-[#0B0B10] px-3.5 py-2.5 text-xs text-zinc-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Technical Specifications Table */}
              <div className="mt-8">
                <h2 className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                  Technical Specifications
                </h2>
                <dl className="mt-3 divide-y divide-zinc-800/80 rounded-2xl border border-zinc-800/90 bg-[#0B0B10]">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 px-5 py-3.5 text-xs sm:text-sm"
                    >
                      <dt className="text-zinc-400">{spec.label}</dt>
                      <dd className="font-bold text-white">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Product Overview Box */}
              <div className="mt-8">
                <h2 className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                  Product Overview
                </h2>
                <div className="mt-3 rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-5 text-sm leading-relaxed text-zinc-300">
                  {product.overview}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Devices & Flavors */}
        <section
          aria-labelledby="related-heading"
          className="mx-auto mt-16 max-w-7xl border-t border-zinc-900 px-4 pt-12 sm:px-6 lg:px-8"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                Recommended For You
              </p>
              <h2
                id="related-heading"
                className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Related Devices &amp; Flavors
              </h2>
            </div>
            <Link
              href={`/categories/${categorySlug}`}
              className="text-xs font-bold text-orange-400 hover:text-orange-300"
            >
              View All {product.category} &rsaquo;
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {relatedProducts.map((rel) => {
              const relSavings = getSavingsAmount(rel);
              const relWa = getWhatsappHref(
                `Hello Vape Shop Jaipur, I want to order ${rel.name} (${formatInr(rel.price)}).`
              );
              return (
                <article
                  key={rel.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-2.5 transition hover:border-orange-500/50 sm:p-3.5"
                >
                  <Link
                    href={`/products/${rel.slug}`}
                    className="relative block aspect-square overflow-hidden rounded-xl bg-[#060608]"
                  >
                    <Image
                      src={rel.image}
                      alt={rel.imageAlt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {relSavings > 0 ? (
                      <span className="absolute top-2 left-2 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-extrabold text-black sm:top-3 sm:left-3 sm:px-3 sm:py-1">
                        Save {formatInr(relSavings)}
                      </span>
                    ) : (
                      rel.badge && (
                        <span className="absolute top-2 left-2 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-extrabold text-black sm:top-3 sm:left-3 sm:px-3 sm:py-1">
                          {rel.badge}
                        </span>
                      )
                    )}
                    <span className="absolute top-2 right-2 max-w-[44%] truncate rounded-full border border-zinc-700 bg-black/80 px-2 py-0.5 text-[9px] font-bold text-zinc-200 uppercase sm:top-3 sm:right-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                      {rel.brand}
                    </span>
                  </Link>
                  <div className="mt-2.5 flex flex-1 flex-col justify-between sm:mt-3.5">
                    <div>
                      <h3 className="truncate text-xs font-bold text-white group-hover:text-orange-400 sm:text-sm">
                        <Link href={`/products/${rel.slug}`}>{rel.name}</Link>
                      </h3>
                      <div className="mt-1 flex flex-wrap items-baseline gap-1.5 sm:mt-1.5 sm:gap-2">
                        <span className="text-base font-extrabold text-orange-500 sm:text-lg">
                          {formatInr(rel.price)}
                        </span>
                        {rel.comparePrice && rel.comparePrice > rel.price && (
                          <span className="text-[11px] text-zinc-500 line-through sm:text-xs">
                            {formatInr(rel.comparePrice)}
                          </span>
                        )}
                      </div>
                    </div>
                    <a
                      href={relWa}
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

        {/* Product-Specific Jaipur FAQs */}
        <section
          aria-labelledby="product-faq-heading"
          className="mx-auto mt-14 max-w-4xl px-4 sm:px-6 lg:px-8"
        >
          <h2
            id="product-faq-heading"
            className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
          >
            {product.name} — Jaipur Buyer FAQs
          </h2>
          <div className="mt-5 space-y-3">
            {getProductFaqs(product).map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-2xl border border-zinc-800/90 bg-[#0B0B10] transition open:border-orange-500/45"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-white marker:hidden sm:text-base">
                  <span>{faq.question}</span>
                </summary>
                <div className="border-t border-zinc-800/70 px-5 pt-3 pb-4 text-sm leading-relaxed text-zinc-400">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Jaipur Customer Reviews Section */}
        <div className="mt-14 border-t border-zinc-900">
          <ReviewsSection productFocus={product.brand} />
        </div>
      </main>
    </>
  );
}
