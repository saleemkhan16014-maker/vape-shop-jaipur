import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Vape Shop Jaipur",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#060608] px-4 py-20 text-center text-white">
      <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1 text-xs font-semibold tracking-widest text-orange-400 uppercase">
        404 • Route Not Found
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm text-zinc-400 sm:text-base">
        The page you requested does not exist on Vape Shop Jaipur. Return to our verified Jaipur vape catalog or browse delivery hubs.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-black shadow-[0_0_24px_rgba(255,107,0,0.45)] transition hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
        >
          Back to Vape Shop Jaipur
        </Link>
        <Link
          href="/#products"
          className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-orange-500/50 hover:text-white"
        >
          Browse Catalog
        </Link>
      </div>
    </main>
  );
}
