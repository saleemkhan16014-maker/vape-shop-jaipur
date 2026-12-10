"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  blogCategories,
  blogPosts,
  type BlogCategory,
} from "@/config/blog";

export function BlogCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* Filter Pills + Search Bar */}
      <div className="mt-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Filter Jaipur vape blog guides by category"
          className="flex flex-wrap gap-2"
        >
          {blogCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                  active
                    ? "orange-glow-btn border-orange-500 bg-orange-500 text-black"
                    : "border-zinc-800 bg-[#0D0D13] text-zinc-300 hover:border-orange-500/45 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="blog-search" className="sr-only">
            Search Jaipur vape guides
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
          <input
            id="blog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides..."
            className="w-full rounded-xl border border-zinc-800 bg-[#0C0C11] py-2 pr-4 pl-10 text-xs text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      {/* Article Cards Stack */}
      {filteredPosts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-zinc-800 bg-[#0B0B10] p-8 text-center">
          <p className="text-sm font-bold text-white">No guides matched your search.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 rounded-xl bg-orange-500 px-4 py-2 text-xs font-extrabold text-black"
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 transition hover:border-orange-500/50 sm:p-7"
            >
              <p className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <time dateTime={post.publishedIso}>{post.dateLabel}</time>
                <span aria-hidden="true">•</span>
                <span>{post.readTime}</span>
                <span aria-hidden="true">•</span>
                <span className="font-bold text-orange-400">{post.category}</span>
              </p>

              <h2 className="mt-2.5 text-xl font-extrabold text-white transition group-hover:text-orange-400 sm:text-2xl">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {post.excerpt}
              </p>

              <div className="mt-5">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-400 transition group-hover:gap-2.5 hover:text-orange-300"
                >
                  <span>Read guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
