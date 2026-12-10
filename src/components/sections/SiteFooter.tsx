import Link from "next/link";
import { AlertTriangle, CheckCircle2, Clock, MapPin, QrCode, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { jaipurHubs } from "@/config/jaipur";
import { catalogProducts } from "@/config/catalog";

const topBrandsLinks = [
  { label: "Elf Bar Disposable Vapes (BC5000)", href: "/products/elfbar-bc5000-disposable-vape-grape-energy" },
  { label: "Lost Mary Turbo Vapes (MT35000, BM6000)", href: "/products/lost-mary-mt35000-turbo-disposable-vape-pineapple-lime" },
  { label: "Uwell Caliburn Pod Kits (G3 Pro, G5 KOKO)", href: "/products/uwell-caliburn-g3-pro-35w-pod-system-full-screen-dynamic-ui" },
  { label: "Vaporesso Pod Systems (XROS 5, Armour G)", href: "/products/vaporesso-xros-5-pod-system-kit" },
  { label: "Geekvape Aegis Series (B60 Boost 2 60W)", href: "/products/geekvape-b60-aegis-boost-2-60w-pod-mod-kit" },
  { label: "Nasty Bolt 50K Hyper Puff Series", href: "/products/nasty-bolt-50k-hyper-puff-disposable-vape" },
  { label: "VOOPOO Argus G2 Mini & Drag Series", href: "/products/voopoo-argus-g2-mini-pod-kit-special-value-double-pack" },
  { label: "iGET 10000 & Move B50000 Pods", href: "/products/iget-10000-puffs-disposable-pod-device" },
  { label: "Pod Salt Classic Tobacco (30ml)", href: "/products/pod-salt-hit-the-spot-classic-tobacco-nic-salt-30ml" },
];

const categoryLinks = [
  { label: "High-Puff Disposable Vapes Jaipur", href: "/#products" },
  { label: "Refillable Pod Mod Kits", href: "/#products" },
  { label: "Nicotine Salt E-Liquids (30ml)", href: "/#products" },
  { label: "Original Mesh Replacement Coils", href: "/#products" },
  { label: "Leak-Proof Refillable Pods", href: "/#products" },
  { label: "Starter Vape Kits for Adults", href: "/#products" },
];

const trendingSearches = [
  { label: "Vape Shop Jaipur", href: "/#home" },
  { label: "Buy Vapes Online Jaipur", href: "/#products" },
  { label: "Disposable Vapes Jaipur", href: "/#products" },
  { label: "Same-Day Vape Delivery Jaipur", href: "/#locations" },
  { label: "Elfbar BC5000 Jaipur", href: "/products/elfbar-bc5000-disposable-vape-grape-energy" },
  { label: "Uwell Caliburn Pod Kit Jaipur", href: "/products/uwell-caliburn-g3-pro-35w-pod-system-full-screen-dynamic-ui" },
  { label: "Lost Mary 35000 Puffs Jaipur", href: "/products/lost-mary-mt35000-turbo-disposable-vape-pineapple-lime" },
  { label: "Vaporesso XROS 3 Mini Jaipur", href: "/products/vaporesso-xros-3-mini-pod-system-kit-1000mah" },
  { label: "Geekvape Aegis B60 Jaipur", href: "/products/geekvape-b60-aegis-boost-2-60w-pod-mod-kit" },
  { label: "Vape Store Malviya Nagar", href: "/locations/malviya-nagar" },
  { label: "Vape Delivery Vaishali Nagar", href: "/locations/vaishali-nagar" },
  { label: "Vape Shop C-Scheme Jaipur", href: "/locations/c-scheme" },
  { label: "Nicotine Salts Jaipur Store", href: "/products/pod-salt-hit-the-spot-classic-tobacco-nic-salt-30ml" },
  { label: "100% Genuine Scannable Vapes", href: "/#about" },
];

const jaipurCorridorLinks = [
  { label: "C-Scheme (302001)", href: "/locations/c-scheme" },
  { label: "Malviya Nagar (302017)", href: "/locations/malviya-nagar" },
  { label: "Vaishali Nagar (302021)", href: "/locations/vaishali-nagar" },
  { label: "Raja Park (302004)", href: "/locations/raja-park" },
  { label: "Mansarovar (302020)", href: "/locations/mansarovar" },
  { label: "MI Road (302001)", href: "/locations/mi-road" },
  { label: "Tonk Road (302015)", href: "/locations/tonk-road" },
  { label: "Jagatpura (302025)", href: "/locations/jagatpura" },
  { label: "Bani Park (302016)", href: "/locations/bani-park" },
  { label: "Civil Lines (302006)", href: "/locations/civil-lines" },
  { label: "Vidyadhar Nagar (302039)", href: "/locations/vidyadhar-nagar" },
  { label: "Pratap Nagar (302033)", href: "/locations/pratap-nagar" },
  { label: "Adarsh Nagar", href: "/locations/raja-park" },
  { label: "Gopalpura Bypass", href: "/locations/tonk-road" },
  { label: "JLN Marg & WTP", href: "/locations/malviya-nagar" },
  { label: "Bapu Nagar & Lal Kothi", href: "/locations/tonk-road" },
  { label: "Shastri Nagar", href: "/locations/bani-park" },
  { label: "Sodala & Hawa Sadak", href: "/locations/civil-lines" },
  { label: "Nirman Nagar & Shyam Nagar", href: "/locations/mansarovar" },
  { label: "Sitapura & Mahal Road", href: "/locations/jagatpura" },
  { label: "Johari Bazar & Pink City", href: "/locations/mi-road" },
  { label: "Sanganer & Airport Rd", href: "/locations/pratap-nagar" },
  { label: "Sikar Road & Ambabari", href: "/locations/vidyadhar-nagar" },
  { label: "Sindhi Camp & Station Rd", href: "/locations/bani-park" },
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
              Serving Jaipur neighborhoods with <strong className="text-zinc-200">same-day express dispatch</strong>, unbranded discreet tamper-evident packaging, and manufacturer anti-counterfeit QR verification across {catalogProducts.length} curated items.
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
              <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0B0B10] px-3 py-2.5">
                <QrCode className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span>QR Code Verified</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0B0B10] px-3 py-2.5">
                <CheckCircle2 className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span>Discreet Box</span>
              </div>
            </div>
          </div>

          {/* Top Brands Jaipur */}
          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-white uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
              Top Brands Jaipur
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
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h2 className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-white uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {categoryLinks.map((item) => (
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
            </ul>
          </div>

          {/* Jaipur Express Hubs */}
          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-white uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
              Jaipur Express Hubs
            </h2>
            <ul className="mt-4 space-y-2 text-xs">
              {jaipurHubs.map((hub) => (
                <li key={hub.slug}>
                  <Link
                    href={`/locations/${hub.slug}`}
                    className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-orange-400"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-400" aria-hidden="true" />
                    <span>
                      Vape Shop {hub.name} ({hub.pinCodes[0]})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trending Jaipur Vape Searches */}
        <div className="mt-12 border-t border-zinc-800/80 pt-8">
          <p className="text-xs font-bold tracking-widest text-zinc-300 uppercase">
            Trending Jaipur Vape Searches{" "}
            <span className="font-normal text-zinc-500">• 100% Authentic Stock</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {trendingSearches.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-lg border border-zinc-800 bg-[#0B0B10] px-3 py-1.5 text-xs text-zinc-300 transition hover:border-orange-500/45 hover:text-orange-400"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Jaipur Same-Day Dispatch Corridors */}
        <div className="mt-8 border-t border-zinc-800/80 pt-7">
          <p className="text-xs font-extrabold tracking-widest text-zinc-200 uppercase">
            Jaipur Same-Day Dispatch Corridors{" "}
            <span className="font-normal text-zinc-500">• Verified 302xxx Zones</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {jaipurCorridorLinks.map((area) => (
              <Link
                key={area.label}
                href={area.href}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800/90 bg-[#0A0A0F] px-3 py-1.5 text-xs text-zinc-300 transition hover:border-orange-500/50 hover:text-orange-400"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500/80" aria-hidden="true" />
                <span>{area.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Mandatory 18+ Warning Box */}
        <div className="mt-8 rounded-2xl border border-orange-500/35 bg-orange-950/20 p-5">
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
            <Link href="/#products" className="hover:text-orange-400">Products</Link>
            <Link href="/#brands" className="hover:text-orange-400">Brands</Link>
            <Link href="/locations" className="hover:text-orange-400">Locations</Link>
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
