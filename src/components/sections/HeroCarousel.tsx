"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroBannerSlide {
  id: number;
  desktopSrc: string;
  desktopWidth: number;
  desktopHeight: number;
  desktopAlt: string;
  mobileSrc: string;
  mobileWidth: number;
  mobileHeight: number;
  mobileAlt: string;
}

const bannerSlides: HeroBannerSlide[] = [
  {
    id: 1,
    desktopSrc: "/images/vape-shop-jaipur-hero-banner-1.png",
    desktopWidth: 2120,
    desktopHeight: 742,
    desktopAlt:
      "Vape Shop Jaipur — 100% Original Products, Fast Delivery in Jaipur, and Dedicated Support",
    mobileSrc: "/images/vape-shop-jaipur-mobile-banner-1.png",
    mobileWidth: 1111,
    mobileHeight: 1416,
    mobileAlt:
      "Vape Shop Jaipur Mobile Showcase — Original Vapes and Fast Delivery in Jaipur",
  },
  {
    id: 2,
    desktopSrc: "/images/vape-shop-jaipur-disposable-vape-jaipur-banner-2.png",
    desktopWidth: 2132,
    desktopHeight: 738,
    desktopAlt:
      "Vape Shop Jaipur — Elfbar and iGET High-Performance Disposable Vapes in Jaipur",
    mobileSrc: "/images/vape-shop-jaipur-disposable-vape-jaipur-mobile-banner-2.png",
    mobileWidth: 1111,
    mobileHeight: 1415,
    mobileAlt:
      "Vape Shop Jaipur Mobile Showcase — Elfbar & iGET Disposable Vapes in Jaipur",
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? bannerSlides.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === bannerSlides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev === bannerSlides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Vape Shop Jaipur Hero Banner Slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden border-b border-zinc-900 bg-[#060608]"
    >
      {/* Desktop Horizontal Left-to-Right Banner Slider (md and above) */}
      <div className="hidden overflow-hidden md:block">
        <div
          className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {bannerSlides.map((slide, idx) => (
            <div key={slide.id} className="w-full shrink-0">
              <Image
                src={slide.desktopSrc}
                alt={slide.desktopAlt}
                width={slide.desktopWidth}
                height={slide.desktopHeight}
                priority={idx === 0}
                sizes="100vw"
                className="h-auto w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Horizontal Left-to-Right Banner Slider (below md) */}
      <div className="block overflow-hidden md:hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {bannerSlides.map((slide, idx) => (
            <div key={slide.id} className="w-full shrink-0">
              <Image
                src={slide.mobileSrc}
                alt={slide.mobileAlt}
                width={slide.mobileWidth}
                height={slide.mobileHeight}
                priority={idx === 0}
                sizes="100vw"
                className="h-auto w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Left / Right Slide Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous hero banner"
        className="absolute top-1/2 left-2.5 z-20 flex -translate-y-1/2 items-center justify-center rounded-full border border-orange-500/40 bg-black/70 p-2 text-white backdrop-blur-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 sm:left-4 sm:p-2.5"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next hero banner"
        className="absolute top-1/2 right-2.5 z-20 flex -translate-y-1/2 items-center justify-center rounded-full border border-orange-500/40 bg-black/70 p-2 text-white backdrop-blur-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 sm:right-4 sm:p-2.5"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Slide Indicator Dots */}
      <div className="absolute right-4 bottom-3 z-20 flex items-center gap-2 rounded-full border border-zinc-800/90 bg-black/80 px-3 py-1.5 backdrop-blur-sm sm:right-6 sm:bottom-4">
        <div className="flex items-center gap-1.5">
          {bannerSlides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show banner slide ${idx + 1}`}
              aria-current={idx === activeIndex ? "true" : undefined}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-6 bg-orange-500"
                  : "w-2 bg-zinc-600 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>
        <span className="text-[11px] font-bold tracking-widest text-zinc-200">
          0{activeIndex + 1} / 0{bannerSlides.length}
        </span>
      </div>
    </section>
  );
}
