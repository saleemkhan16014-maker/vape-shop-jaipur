import type { Graph } from "schema-dts";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { TrustAndZones } from "@/components/sections/TrustAndZones";
import { CatalogSection } from "@/components/sections/CatalogSection";
import { AboutAndBrandsSection } from "@/components/sections/AboutAndBrandsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { JaipurStandardsSection } from "@/components/sections/JaipurStandardsSection";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { catalogProducts } from "@/config/catalog";
import { jaipurFaqs, jaipurHubs, jaipurPinCodeMap } from "@/config/jaipur";
import { categoryHubs } from "@/config/taxonomy";
import { buildAbsoluteUrl, siteConfig } from "@/config/seo";

function buildHomeJsonLd(): Graph {
  const baseId = siteConfig.siteUrl ?? "urn:vape-shop-jaipur";
  const orgId = `${baseId}#organization`;
  const siteId = `${baseId}#website`;
  const pageId = `${baseId}#webpage`;
  const logoUrl = buildAbsoluteUrl("/images/vape-shop-jaipur-logo.png");
  const ogUrl = buildAbsoluteUrl(siteConfig.ogImagePath);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": orgId,
        name: siteConfig.brandName,
        alternateName: ["Vape Shop in Jaipur", "Vape Store Jaipur"],
        description: siteConfig.description,
        telephone: `+${siteConfig.whatsappNumber}`,
        priceRange: "₹350 - ₹4,600",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI",
        knowsAbout: siteConfig.secondaryKeywords,
        ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
        ...(logoUrl ? { logo: logoUrl, image: logoUrl } : {}),
        ...(siteConfig.contactEmail ? { email: siteConfig.contactEmail } : {}),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "10:00",
            closes: "22:00",
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jaipur",
          addressRegion: "RJ",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.9124,
          longitude: 75.7873,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: `+${siteConfig.whatsappNumber}`,
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        areaServed: [
          {
            "@type": "City",
            name: "Jaipur",
            containedInPlace: {
              "@type": "State",
              name: "Rajasthan",
            },
          },
          ...jaipurHubs.map((hub) => ({
            "@type": "Place" as const,
            name: `${hub.name}, Jaipur`,
            address: {
              "@type": "PostalAddress" as const,
              addressLocality: "Jaipur",
              addressRegion: "RJ",
              postalCode: hub.pinCodes[0],
              addressCountry: "IN",
            },
<<<<<<< HEAD
=======
          })),
          ...Object.entries(jaipurPinCodeMap).map(([pin, area]) => ({
            "@type": "Place" as const,
            name: `${area}, Jaipur (${pin})`,
            address: {
              "@type": "PostalAddress" as const,
              postalCode: pin,
              addressLocality: "Jaipur",
              addressRegion: "RJ",
              addressCountry: "IN",
            },
>>>>>>> bb3e04338107e176a33d685ad7225b20f473e6b3
          })),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Vape Shop Jaipur Catalog",
          itemListElement: categoryHubs.map((cat) => ({
            "@type": "OfferCatalog",
            name: cat.category,
            url: buildAbsoluteUrl(`/categories/${cat.slug}`),
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        name: siteConfig.brandName,
        ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
        inLanguage: siteConfig.language,
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        name: siteConfig.title,
        description: siteConfig.description,
        url: `${siteConfig.siteUrl}/`,
        inLanguage: siteConfig.language,
        isPartOf: { "@id": siteId },
        about: { "@id": orgId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: ogUrl,
          contentUrl: ogUrl,
        },
      },
      {
        "@type": "ItemList",
        name: "Bestselling Vapes & Pod Systems at Vape Shop Jaipur",
        numberOfItems: 12,
        itemListElement: catalogProducts.slice(0, 12).map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: product.name,
          url: buildAbsoluteUrl(`/products/${product.slug}`),
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: jaipurFaqs.map((faq) => ({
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

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />
      <main id="main-content">
        <HeroCarousel />
        <TrustAndZones />
        <CatalogSection />
        <AboutAndBrandsSection />
        <ReviewsSection />
        <JaipurStandardsSection />
        <BlogPreviewSection />
        <FaqSection />
        <ContactCtaSection />
      </main>
    </>
  );
}
