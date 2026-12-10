import type { Graph } from "schema-dts";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { TrustAndZones } from "@/components/sections/TrustAndZones";
import { CatalogSection } from "@/components/sections/CatalogSection";
import { AboutAndBrandsSection } from "@/components/sections/AboutAndBrandsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { JaipurStandardsSection } from "@/components/sections/JaipurStandardsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { jaipurFaqs, jaipurHubs } from "@/config/jaipur";
import { buildAbsoluteUrl, siteConfig } from "@/config/seo";

function buildHomeJsonLd(): Graph {
  const baseId = siteConfig.siteUrl ?? "urn:vape-shop-jaipur";
  const orgId = `${baseId}#organization`;
  const siteId = `${baseId}#website`;
  const pageId = `${baseId}#webpage`;
  const logoUrl = buildAbsoluteUrl("/images/vape-shop-jaipur-logo.png");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": orgId,
        name: siteConfig.brandName,
        description: siteConfig.description,
        telephone: `+${siteConfig.whatsappNumber}`,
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
          })),
        ],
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
          url: buildAbsoluteUrl(siteConfig.ogImagePath),
          contentUrl: buildAbsoluteUrl(siteConfig.ogImagePath),
        },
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
        <FaqSection />
        <ContactCtaSection />
      </main>
    </>
  );
}
