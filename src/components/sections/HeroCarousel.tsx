"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
    desktopSrc: "/images/vape-shop-jaipur-hero-banner-1.webp",
    desktopWidth: 2120,
    desktopHeight: 742,
    desktopAlt:
      "Vape Shop Jaipur — 100% Original Products, Fast Delivery in Jaipur, and Dedicated Support",
    mobileSrc: "/images/vape-shop-jaipur-mobile-banner-1.webp",
    mobileWidth: 1111,
    mobileHeight: 1416,
    mobileAlt:
      "Vape Shop Jaipur Mobile Showcase — Original Vapes and Fast Delivery in Jaipur",
  },
  {
    id: 2,
    desktopSrc: "/images/vape-shop-jaipur-disposable-vape-jaipur-banner-2.webp",
    desktopWidth: 2120,
    desktopHeight: 742,
    desktopAlt:
      "Vape Shop Jaipur — Elfbar and iGET High-Performance Disposable Vapes in Jaipur",
    mobileSrc: "/images/vape-shop-jaipur-disposable-vape-jaipur-mobile-banner-2.webp",
    mobileWidth: 1111,
    mobileHeight: 1415,
    mobileAlt:
      "Vape Shop Jaipur Mobile Showcase — Elfbar & iGET Disposable Vapes in Jaipur",
  },
];

// [Clone of Last, ...Real Slides, Clone of First] for seamless continuous infinite sliding
const extendedSlides = [
  bannerSlides[bannerSlides.length - 1],
  ...bannerSlides,
  bannerSlides[0],
];

export function HeroCarousel() {
  // Start at index 1 (first real slide)
  const [trackIndex, setTrackIndex] = useState(1);
  const [enableTransition, setEnableTransition] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [manualTick, setManualTick] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const realCount = bannerSlides.length;
  const activeDotIndex =
    trackIndex === 0
      ? realCount - 1
      : trackIndex === realCount + 1
      ? 0
      : trackIndex - 1;

  const goNext = useCallback((isManual = false) => {
    setEnableTransition(true);
    setTrackIndex((prev) => (prev >= realCount + 1 ? realCount + 1 : prev + 1));
    if (isManual) setManualTick((t) => t + 1);
  }, [realCount]);

  const goPrev = useCallback((isManual = false) => {
    setEnableTransition(true);
    setTrackIndex((prev) => (prev <= 0 ? 0 : prev - 1));
    if (isManual) setManualTick((t) => t + 1);
  }, []);

  const goToSlide = (dotIdx: number) => {
    setEnableTransition(true);
    setTrackIndex(dotIdx + 1);
    setManualTick((t) => t + 1);
  };

  const handleTransitionEnd = () => {
    if (trackIndex === realCount + 1) {
      setEnableTransition(false);
      setTrackIndex(1);
    } else if (trackIndex === 0) {
      setEnableTransition(false);
      setTrackIndex(realCount);
    }
  };

  // Re-enable CSS transition on the frame after an instant clone-reset snap
  useEffect(() => {
    if (enableTransition) return;
    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setEnableTransition(true);
      });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [enableTransition]);

  // Continuous auto-slider (resets timer after manual interaction, pauses only while hovered)
  useEffect(() => {
    if (isHovered) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      goNext(false);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isHovered, manualTick, goNext]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        goNext(true);
      } else {
        goPrev(true);
      }
    }
    touchStartX.current = null;
  };

  const trackTransitionClass = enableTransition
    ? "transition-transform duration-700 ease-in-out motion-reduce:transition-none"
    : "transition-none";

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Vape Shop Jaipur Hero Banner Slider"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden border-b border-zinc-900 bg-[#060608]"
    >
      {/* Desktop Continuous Horizontal Slider (md and above) */}
      <div className="hidden overflow-hidden md:block">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex ${trackTransitionClass}`}
          style={{ transform: `translateX(-${trackIndex * 100}%)` }}
        >
          {extendedSlides.map((slide, idx) => {
            const isClone = idx === 0 || idx === extendedSlides.length - 1;
            return (
              <div
                key={`desktop-${slide.id}-${idx}`}
                aria-hidden={isClone || undefined}
                className="w-full shrink-0"
              >
                <Image
                  src={slide.desktopSrc}
                  alt={slide.desktopAlt}
                  width={slide.desktopWidth}
                  height={slide.desktopHeight}
                  priority={idx === 1}
                  fetchPriority={idx === 1 ? "high" : "low"}
                  loading={idx === 1 ? undefined : "lazy"}
                  sizes="100vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Continuous Horizontal Slider (below md) */}
      <div className="block overflow-hidden md:hidden">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex ${trackTransitionClass}`}
          style={{ transform: `translateX(-${trackIndex * 100}%)` }}
        >
          {extendedSlides.map((slide, idx) => {
            const isClone = idx === 0 || idx === extendedSlides.length - 1;
            return (
              <div
                key={`mobile-${slide.id}-${idx}`}
                aria-hidden={isClone || undefined}
                className="w-full shrink-0"
              >
                <Image
                  src={slide.mobileSrc}
                  alt={slide.mobileAlt}
                  width={slide.mobileWidth}
                  height={slide.mobileHeight}
                  priority={idx === 1}
                  fetchPriority={idx === 1 ? "high" : "low"}
                  loading={idx === 1 ? undefined : "lazy"}
                  sizes="100vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Manual Left / Right Slide Controls */}
      <button
        type="button"
        onClick={() => goPrev(true)}
        aria-label="Previous hero banner"
        className="absolute top-1/2 left-2.5 z-20 flex -translate-y-1/2 items-center justify-center rounded-full border border-orange-500/40 bg-black/70 p-2 text-white backdrop-blur-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 sm:left-4 sm:p-2.5"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => goNext(true)}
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
              onClick={() => goToSlide(idx)}
              aria-label={`Show banner slide ${idx + 1}`}
              aria-current={idx === activeDotIndex ? "true" : undefined}
              className={`h-2 rounded-full transition-all ${
                idx === activeDotIndex
                  ? "w-6 bg-orange-500"
                  : "w-2 bg-zinc-600 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>
        <span className="text-[11px] font-bold tracking-widest text-zinc-200">
          0{activeDotIndex + 1} / 0{realCount}
        </span>
      </div>
    </section>
  );
}
