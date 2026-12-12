"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, MessageCircle, X, Zap } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { jaipurHubs } from "@/config/jaipur";
import { getWhatsappHref } from "@/config/seo";

const navLinks = [
  { label: "Home", href: "/", matchPrefix: "/" },
  { label: "Categories", href: "/categories", matchPrefix: "/categories" },
  { label: "Brands", href: "/brands", matchPrefix: "/brands" },
  { label: "Locations", href: "/locations", matchPrefix: "/locations" },
  { label: "Verify QR", href: "/verify", matchPrefix: "/verify" },
  { label: "Blog", href: "/blog", matchPrefix: "/blog" },
  { label: "Contact", href: "/contact", matchPrefix: "/contact" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const whatsappHref = getWhatsappHref();

  const isActive = (item: (typeof navLinks)[number]) => {
    if (item.href === "/") return pathname === "/";
    return pathname === item.matchPrefix || pathname.startsWith(`${item.matchPrefix}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#060608]/95 backdrop-blur-md">
      {/* Top Announcement Bar */}
      <div className="border-b border-zinc-900 bg-[#040406] px-3 py-2 text-center text-[11px] text-zinc-300 sm:px-4 sm:text-xs">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
          <Zap className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
          <span>
            Same-Day Express Dispatch in <strong className="font-semibold text-white">Jaipur</strong>{" "}
            • 100% QR-Verified Original • Strictly 18+
          </span>
        </p>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <BrandLogo priority variant="header" />

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-6">
          {navLinks.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 ${
                  active ? "font-bold text-orange-400" : "text-zinc-300 hover:text-orange-400"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/locations"
            className="hidden items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-2 text-xs font-medium whitespace-nowrap text-zinc-300 transition hover:border-orange-500/40 hover:text-white xl:inline-flex"
          >
            <MapPin className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
            <span>
              Delivering to <strong className="font-semibold text-white">Jaipur</strong>
            </span>
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-extrabold whitespace-nowrap text-black transition hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-200 transition hover:border-orange-500/50 hover:text-orange-400 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-zinc-800 bg-[#0A0A0E] px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-zinc-900 hover:text-orange-400 ${
                    active ? "bg-zinc-900 font-bold text-orange-400" : "text-zinc-200"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-zinc-800 pt-4">
            <Link
              href="/locations"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200"
            >
              <MapPin className="h-4 w-4 text-orange-400" aria-hidden="true" />
              <span>All {jaipurHubs.length} Jaipur Delivery Hubs</span>
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-extrabold text-black"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
