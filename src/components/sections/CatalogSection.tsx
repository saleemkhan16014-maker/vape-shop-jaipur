"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  catalogProducts,
  productCategories,
  type ProductCategory,
} from "@/config/catalog";
import { ProductGridCard } from "@/components/ui/ProductGridCard";

interface CatalogSectionProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
}

export function CatalogSection({
  eyebrow = "Verified 100% Authentic Catalog",
  heading = "Trending Devices & Flavors",
  subtitle,
}: CatalogSectionProps = {}) {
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

  return (
    <section
      id="products"
      aria-labelledby="catalog-heading"
      className="scroll-mt-28 border-b border-zinc-900 bg-[#060608] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Search Input */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
              {eyebrow}
            </p>
            <h2
              id="catalog-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              {subtitle ??
                `Showing ${filteredProducts.length} premium products with same-day Jaipur dispatch`}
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

        {/* Category Filter Tabs (Matches Screenshot Style in Black & Orange) */}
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

        {/* Product Grid (Items 1-25 at top, followed by 26-52) */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-zinc-800 bg-[#0B0B10] p-10 text-center">
            <p className="text-base font-bold text-white">
              No matching devices found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              Try clearing your search or select &ldquo;All&rdquo; to browse all {catalogProducts.length} Jaipur products.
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
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductGridCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
