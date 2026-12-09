"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Search } from "lucide-react";
import {
  catalogProducts,
  productCategories,
  type ProductCategory,
} from "@/config/catalog";
import { getWhatsappHref, siteConfig } from "@/config/seo";

export function CatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: catalogProducts.length };
    for (const product of catalogProducts) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.capacityLabel.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const isExternalWhatsapp = Boolean(siteConfig.whatsappNumber);

  return (
    <section
      id="products"
      aria-labelledby="catalog-heading"
      className="border-b border-zinc-900 bg-[#060608] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Search Input (Matches Screenshot 3) */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
              Verified 100% Authentic Catalog
            </p>
            <h2
              id="catalog-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Trending Devices &amp; Flavors
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Showing {filteredProducts.length} verified products with same-day Jaipur dispatch
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="catalog-search" className="sr-only">
              Search catalog by brand, device, or puffs
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by brand, device, puffs..."
              className="w-full rounded-xl border border-zinc-800 bg-[#0C0C11] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter Jaipur vape catalog by category"
          className="mt-7 flex flex-wrap gap-2.5"
        >
          {productCategories.map((cat) => {
            const isActive = selectedCategory === cat.label;
            const count = categoryCounts[cat.label] ?? 0;
            return (
              <button
                key={cat.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.label)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                  isActive
                    ? "orange-glow-btn border-orange-500 bg-orange-500 text-black"
                    : "border-zinc-800 bg-[#0D0D13] text-zinc-300 hover:border-orange-500/45 hover:text-white"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${
                    isActive ? "bg-black/20 text-black" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-zinc-800 bg-[#0B0B10] p-10 text-center">
            <p className="text-base font-bold text-white">
              No matching devices found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              Try clearing your search or select &ldquo;All&rdquo; to browse our full Jaipur inventory.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-5 rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-extrabold text-black"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const inquiryHref = getWhatsappHref(
                `Hello Vape Shop Jaipur, I'd like to inquire about ${product.name} (${product.capacityLabel}) for Jaipur delivery.`
              );
              return (
                <article
                  key={product.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#0B0B10] transition duration-200 hover:border-orange-500/50"
                >
                  {/* Image Box */}
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative block aspect-square w-full overflow-hidden bg-[#060608]"
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 rounded-full bg-orange-500 px-3 py-1 text-[11px] font-extrabold text-black shadow">
                      {product.badge ?? product.capacityLabel}
                    </div>
                    <div className="absolute top-3 right-3 rounded-full border border-zinc-700/80 bg-black/80 px-3 py-1 text-[10px] font-bold tracking-wider text-zinc-100 uppercase backdrop-blur-sm">
                      {product.brand}
                    </div>
                  </Link>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-orange-400 uppercase">
                        {product.category} • {product.capacityLabel}
                      </p>
                      <h3 className="mt-1.5 line-clamp-2 text-base font-bold text-white transition group-hover:text-orange-400">
                        <Link href={`/products/${product.slug}`}>{product.name}</Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-zinc-800/80 pt-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-200">
                          <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
                          In Stock • Jaipur
                        </span>
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1 font-bold text-orange-400 hover:text-orange-300"
                        >
                          <span>Specs</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>

                      <a
                        href={inquiryHref}
                        target={isExternalWhatsapp ? "_blank" : undefined}
                        rel={isExternalWhatsapp ? "noopener noreferrer" : undefined}
                        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-extrabold text-black transition hover:bg-orange-400"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isExternalWhatsapp ? "Order on WhatsApp" : "Check Jaipur Price"}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
