import Link from "next/link";
import { AlertTriangle, CheckCircle2, Clock, MapPin, QrCode, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { jaipurHubs } from "@/config/jaipur";
import { catalogProducts } from "@/config/catalog";
import { categoryHubs } from "@/config/taxonomy";

const topBrandsLinks = [
  { label: "Elf Bar (BC5000 & Ice King)", href: "/brands/elfbar-jaipur" },
  { label: "Lost Mary (MT35000 & BM6000)", href: "/brands/lost-mary-jaipur" },
  { label: "Uwell Caliburn (G3 Pro & G5 KOKO)", href: "/brands/uwell-jaipur" },
  { label: "Vaporesso (XROS 5 & Armour G)", href: "/brands/vaporesso-jaipur" },
  { label: "Geekvape (Aegis B60 Boost 2)", href: "/brands/geekvape-jaipur" },
  { label: "Nasty (Bolt 50K & Salt Nic)", href: "/brands/nasty-jaipur" },
  { label: "VOOPOO (Argus G2 & Drag Series)", href: "/brands/voopoo-jaipur" },
  { label: "iGET (10000 & Move B50000)", href: "/brands/iget-jaipur" },
  { label: "Pod Salt (UK 30ml Nic Salts)", href: "/brands/pod-salt-jaipur" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#050507] pt-14 pb-24 text-zinc-400 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top 4-column grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <BrandLogo variant="footer" />
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              <strong className="text-zinc-200">Vape Shop Jaipur</strong> is Rajasthan&apos;s dedicated destination for QR-verified, original imported disposable vapes, refillable pod kits, coils, and premium nicotine salts.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Serving {jaipurHubs.length} Jaipur neighborhoods with <strong className="text-zinc-200">same-day express dispatch</strong>, unbranded discreet tamper-evident packaging, and manufacturer anti-counterfeit QR verification across {catalogProducts.length} curated items.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 text-xs font-medium text-zinc-200">
              <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0B0B10] px-3 py-2.5">
                <ShieldCheck className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0B0B10] px-3 py-2.5">
                <Clock className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span>Same-Day Jaipur</span>
              </div>
              <Link
                href="/verify"
                className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0B0B10] px-3 py-2.5 transition hover:border-orange-500/45"
              >
                <QrCode className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span>QR Code Verified</span>
              </Link>
              <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0B0B10] px-3 py-2.5">
                <CheckCircle2 className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span>Discreet Box</span>
              </div>
            </div>
          </div>

          {/* Top Brands */}
          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-white uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
              Top Brands
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {topBrandsLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-orange-400"
                  >
                    <span className="text-orange-500/70" aria-hidden="true">›</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/brands"
                  className="inline-flex items-center gap-1.5 font-bold text-orange-400 hover:text-orange-300"
                >
                  <span>View All 19 Brands &rsaquo;</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h2 className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-white uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {categoryHubs.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-orange-400"
                  >
                    <span className="text-orange-500/70" aria-hidden="true">›</span>
                    <span>{cat.category}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/verify"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-orange-400"
                >
                  <span className="text-orange-500/70" aria-hidden="true">›</span>
                  <span>QR Authenticity Check</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-orange-400"
                >
                  <span className="text-orange-500/70" aria-hidden="true">›</span>
                  <span>Jaipur Buying Guides</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-orange-400"
                >
                  <span className="text-orange-500/70" aria-hidden="true">›</span>
                  <span>Contact Jaipur Desk</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Jaipur Delivery Hubs */}
          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-white uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
              Jaipur Delivery Hubs
            </h2>
            <ul className="mt-4 space-y-2 text-xs">
              {jaipurHubs.slice(0, 8).map((hub) => (
                <li key={hub.slug}>
                  <Link
                    href={`/locations/${hub.slug}`}
                    className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-orange-400"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-400" aria-hidden="true" />
                    <span>
                      {hub.name} ({hub.pinCodes[0]})
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1.5 font-bold text-orange-400 hover:text-orange-300"
                >
                  <span>Explore All {jaipurHubs.length} Hubs &rsaquo;</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory 18+ Warning Box */}
        <div className="mt-10 rounded-2xl border border-orange-500/35 bg-orange-950/20 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/15 text-orange-400">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xs font-extrabold tracking-wider text-orange-400 uppercase">
                Mandatory Age Restriction Notice (Strictly 18+ Only)
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                Nicotine is an addictive chemical. All products cataloged on Vape Shop Jaipur are exclusively intended for existing adult nicotine consumers and smokers of legal adult age (18 years or older). Age and identity verification are strictly required prior to fulfillment and doorstep delivery in Jaipur. Keep strictly out of reach of children and pets.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} <strong className="text-zinc-300">Vape Shop Jaipur</strong>. All rights reserved. Jaipur&apos;s Verified Authentic Vape Catalog.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-orange-400">Home</Link>
            <Link href="/categories" className="hover:text-orange-400">Categories</Link>
            <Link href="/brands" className="hover:text-orange-400">Brands</Link>
            <Link href="/locations" className="hover:text-orange-400">Locations</Link>
            <Link href="/verify" className="hover:text-orange-400">Verify QR</Link>
            <Link href="/blog" className="hover:text-orange-400">Blog</Link>
            <Link href="/contact" className="hover:text-orange-400">Contact</Link>
            <span className="inline-flex items-center gap-1.5 text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
              Same-Day Jaipur Dispatch Active
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
