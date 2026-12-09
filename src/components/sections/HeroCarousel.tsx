"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Headset,
  QrCode,
  ShieldCheck,
  Truck,
} from "lucide-react";

interface HeroSlide {
  id: number;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  subStrip: string;
  image: string;
  imageAlt: string;
}

const slides: HeroSlide[] = [
  {
    id: 1,
    eyebrow: "PREMIUM VAPES. BOLDER EXPERIENCES.",
    headlineLine1: "VAPE SHOP JAIPUR —",
    headlineLine2: "PREMIUM VAPE DESTINATION",
    subStrip: "TOP BRANDS  |  QR-VERIFIED STOCK  |  SAME-DAY JAIPUR DISPATCH",
    image: "/images/hero-jaipur-1.jpg",
    imageAlt:
      "Vape Shop Jaipur hero showcase featuring matte black and orange pod vapes with Hawa Mahal Jaipur night silhouette",
  },
  {
    id: 2,
    eyebrow: "100% AUTHENTIC HARDWARE & SALTS.",
    headlineLine1: "JAIPUR EXPRESS HUB",
    headlineLine2: "DISPOSABLES & POD SYSTEMS",
    subStrip: "ELFBAR  |  LOST MARY  |  UWELL CALIBURN  |  VAPORESSO  |  GEEKVAPE",
    image: "/images/hero-jaipur-2.jpg",
    imageAlt:
      "Refillable pod systems and disposable vapes in Jaipur with Albert Hall Museum illuminated in orange",
  },
  {
    id: 3,
    eyebrow: "DISCREET DOORSTEP DELIVERY IN JAIPUR.",
    headlineLine1: "TRUSTED ACROSS",
    headlineLine2: "12+ JAIPUR NEIGHBORHOODS",
    subStrip: "MALVIYA NAGAR  |  VAISHALI NAGAR  |  C-SCHEME  |  RAJA PARK",
    image: "/images/hero-jaipur-1.jpg",
    imageAlt:
      "Same-day discreet vape delivery across Jaipur neighborhoods including Malviya Nagar and Vaishali Nagar",
  },
];

const heroTrustBadges = [
  {
    icon: ShieldCheck,
    line1: "100%",
    line2: "ORIGINAL",
    line3: "PRODUCTS",
  },
  {
    icon: Truck,
    line1: "FAST",
    line2: "DISPATCH",
    line3: "IN JAIPUR",
  },
  {
    icon: QrCode,
    line1: "QR CODE",
    line2: "VERIFIED",
    line3: "AUTHENTICITY",
  },
  {
    icon: Headset,
    line1: "DEDICATED",
    line2: "JAIPUR",
    line3: "SUPPORT",
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="home"
      aria-label="Vape Shop Jaipur Featured Showcase"
      className="relative overflow-hidden border-b border-zinc-900 bg-[#060608]"
    >
      {/* Background Hero Visual */}
      <div className="relative mx-auto min-h-[500px] max-w-[1440px] lg:min-h-[560px]">
        <Image
          src={activeSlide.image}
          alt={activeSlide.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-90 transition-opacity duration-500"
        />

        {/* Dark Gradient Overlay so Left Copy Stays Razor-Sharp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#060608] via-[#060608]/88 to-transparent lg:via-[#060608]/75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-[#060608]/40"
        />

        {/* Outlined JAIPUR Watermark (Right Side) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 right-8 hidden select-none text-[88px] font-black tracking-widest uppercase lg:block xl:text-[116px] jaipur-outline-text"
        >
          JAIPUR
        </div>

        {/* Top-Right Feature Tag Strip */}
        <div className="relative z-10 mx-auto flex max-w-7xl justify-end px-4 pt-5 sm:px-6 lg:px-8">
          <p className="hidden items-center gap-4 text-[11px] font-semibold tracking-[0.22em] text-zinc-300 uppercase sm:flex">
            <span>Premium Vapes</span>
            <span className="text-orange-500" aria-hidden="true">|</span>
            <span>Original Brands</span>
            <span className="text-orange-500" aria-hidden="true">|</span>
            <span>Jaipur Dispatch</span>
          </p>
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-center px-4 pt-6 pb-16 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20">
          <div className="max-w-2xl">
            {/* Hero Wordmark */}
            <div className="mb-4 inline-flex flex-col">
              <span className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                vape shop<span className="text-orange-500">.</span>
              </span>
              <span className="text-xs font-extrabold tracking-[0.42em] text-orange-400 uppercase">
                JAIPUR
              </span>
            </div>

            <p className="text-xs font-semibold tracking-[0.26em] text-zinc-300 uppercase sm:text-sm">
              {activeSlide.eyebrow}
            </p>

            {/* Exactly ONE primary H1 on homepage */}
            <h1 className="mt-3 text-3xl leading-[1.06] font-black tracking-tight text-white uppercase italic sm:text-5xl lg:text-[54px]">
              <span className="block">{activeSlide.headlineLine1} </span>
              <span className="block text-orange-500">{activeSlide.headlineLine2}</span>
            </h1>

            <div className="mt-4 h-0.5 w-64 max-w-full bg-gradient-to-r from-orange-500 via-orange-400 to-transparent" />

            <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-zinc-200 uppercase sm:text-sm">
              {activeSlide.subStrip}
            </p>

            {/* 4 Trust Badges Row (Matches Template Screenshot 1) */}
            <div className="mt-8 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-0">
              {heroTrustBadges.map((badge, idx) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.line2}
                    className={`flex flex-col items-center text-center sm:px-3 ${
                      idx > 0 ? "sm:border-l sm:border-orange-500/35" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/45 bg-orange-500/10 text-orange-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-2 text-[10px] leading-tight font-bold tracking-wider text-zinc-200 uppercase">
                      {badge.line1}
                      <br />
                      {badge.line2}
                      <br />
                      <span className="text-orange-400">{badge.line3}</span>
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quick Hero Links for Crawlability & UX */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/#products"
                className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-xs font-extrabold tracking-wide text-black uppercase transition hover:bg-orange-400"
              >
                Explore Jaipur Catalog
              </Link>
              <Link
                href="/#locations"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-5 py-3 text-xs font-bold tracking-wide text-zinc-100 uppercase transition hover:border-orange-500/50 hover:text-orange-400"
              >
                Check Jaipur Pin Code
              </Link>
            </div>
          </div>
        </div>

        {/* Left/Right Carousel Buttons */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous hero slide"
          className="absolute top-1/2 left-3 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-zinc-700/80 bg-black/70 p-2.5 text-zinc-200 transition hover:border-orange-500 hover:text-orange-400 sm:flex"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next hero slide"
          className="absolute top-1/2 right-3 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-zinc-700/80 bg-black/70 p-2.5 text-zinc-200 transition hover:border-orange-500 hover:text-orange-400 sm:flex"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Bottom-Right Slide Indicator Pill (01 / 03) */}
        <div className="absolute right-6 bottom-5 z-20 flex items-center gap-2.5 rounded-full border border-zinc-800 bg-black/80 px-3.5 py-1.5 backdrop-blur-sm">
          <div className="flex items-center gap-1.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show hero slide ${idx + 1}`}
                aria-current={idx === activeIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-6 bg-orange-500"
                    : "w-2 bg-zinc-600 hover:bg-zinc-400"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-bold tracking-widest text-zinc-300">
            0{activeIndex + 1} / 0{slides.length}
          </span>
        </div>
      </div>
    </section>
  );
}
