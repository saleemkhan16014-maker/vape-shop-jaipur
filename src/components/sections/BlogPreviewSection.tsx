import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { blogPosts } from "@/config/blog";

export function BlogPreviewSection() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <section
      id="guides"
      aria-labelledby="guides-heading"
      className="scroll-mt-28 border-b border-zinc-900 bg-[#07070A] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Jaipur Buyer Resources</span>
            </p>
            <h2
              id="guides-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Jaipur Vape Guides &amp; <span className="text-orange-500">Comparisons</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              In-depth local buying guides, QR authenticity walkthroughs, and device comparisons for Jaipur adult buyers.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-zinc-800 bg-[#0E0E14] px-4 py-2.5 text-xs font-bold text-zinc-200 transition hover:border-orange-500/45 hover:text-orange-400 sm:self-auto"
          >
            <span>All {blogPosts.length} Guides</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 transition hover:border-orange-500/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-zinc-400">
                  <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-orange-400">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-zinc-500" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-4 text-lg leading-snug font-bold text-white transition group-hover:text-orange-400">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 border-t border-zinc-800/80 pt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 transition group-hover:text-orange-300"
                >
                  <span>Read Jaipur Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
