export interface SiteConfig {
  brandName: string;
  shortName: string;
  city: string;
  region: string;
  country: string;
  language: string;
  locale: string;
  siteUrl: string | null;
  isProductionDomainConfigured: boolean;
  whatsappNumber: string;
  whatsappDisplay: string;
  contactEmail: string | null;
  googleSiteVerification: string | null;
  gaId: string | null;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  description: string;
  ogImagePath: string;
  serviceHours: string;
  minimumAge: number;
}

const CONFIRMED_WHATSAPP_DIGITS = "917404563603";
const CONFIRMED_WHATSAPP_DISPLAY = "+91 74045 63603";

function normalizeProductionUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname.toLowerCase();
    if (
      parsed.protocol !== "https:" ||
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "example.com" ||
      hostname.endsWith(".example.com")
    ) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

function sanitizeWhatsappNumber(raw: string | undefined): string {
  if (!raw) return CONFIRMED_WHATSAPP_DIGITS;
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits.length >= 10 ? digits : CONFIRMED_WHATSAPP_DIGITS;
}

const rawProductionOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

const resolvedSiteUrl = normalizeProductionUrl(rawProductionOrigin);

export const siteConfig: SiteConfig = {
  brandName: "Vape Shop Jaipur",
  shortName: "Vape Shop Jaipur",
  city: "Jaipur",
  region: "Rajasthan",
  country: "IN",
  language: "en-IN",
  locale: "en_IN",
  siteUrl: resolvedSiteUrl,
  isProductionDomainConfigured: Boolean(resolvedSiteUrl),
  whatsappNumber: sanitizeWhatsappNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  whatsappDisplay: CONFIRMED_WHATSAPP_DISPLAY,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || null,
  gaId: process.env.NEXT_PUBLIC_GA_ID?.trim() || null,
  primaryKeyword: "vape shop jaipur",
  secondaryKeywords: [
    "buy vape in jaipur",
    "vape store jaipur",
    "disposable vape jaipur",
    "pod system jaipur",
    "e-liquid jaipur",
    "vape delivery jaipur",
    "vape shop malviya nagar jaipur",
    "vape shop vaishali nagar jaipur",
    "vape shop c scheme jaipur",
  ],
  title: "Vape Shop Jaipur | Authentic Vapes, Pods & E-Liquids",
  description:
    "Vape Shop Jaipur: 100% QR-verified disposable vapes, pod systems, starter kits & e-liquids with same-day dispatch across Jaipur. Strictly 18+.",
  ogImagePath: "/opengraph-image",
  serviceHours: "10:00 AM – 10:00 PM IST",
  minimumAge: 18,
};

export function getWhatsappHref(customMessage?: string): string {
  const defaultMsg =
    customMessage ??
    "Hello Vape Shop Jaipur, I would like to check stock availability and Jaipur delivery options (18+ verified).";
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(defaultMsg)}`;
}

export function buildAbsoluteUrl(pathname: string): string | undefined {
  if (!siteConfig.siteUrl) return undefined;
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${siteConfig.siteUrl}${normalizedPath}`;
}
