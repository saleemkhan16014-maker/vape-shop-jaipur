import Link from "next/link";
import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { categoryHubs, getAllBrandHubs, getBrandSlug } from "@/config/taxonomy";

const brandList = [
  { name: "ELFBAR", note: "BC5000 & High-Puff Disposables" },
  { name: "LOST MARY", note: "MT35000 Turbo & BM6000" },
  { name: "UWELL", note: "Caliburn G3 Pro & GK3 KOKO" },
  { name: "VAPORESSO", note: "XROS 4 Mini & Armour G" },
  { name: "GEEKVAPE", note: "Aegis B60 Boost 2" },
  { name: "NASTY", note: "Bolt 50K Hyper Puff" },
  { name: "VOOPOO", note: "Argus G2 Top-Fill" },
  { name: "IGET", note: "10000 Puffs Disposable Pods" },
  { name: "POD SALT", note: "UK 30ml Nicotine Salts" },
];

export function AboutAndBrandsSection() {
  const allBrands = getAllBrandHubs();

  return (
    <>
      {/* About Section */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-28 border-b border-zinc-900 bg-[#07070A] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                About Us
              </p>
              <h2
                id="about-heading"
                className="mt-2.5 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl"
              >
                Vape Shop Jaipur – Premium Vapes,{" "}
                <span className="text-orange-500">Pods &amp; E-Liquids</span>
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                <p>
                  Welcome to <strong className="text-white">Vape Shop Jaipur</strong>, Jaipur&apos;s dedicated destination for adult customers searching for a reliable <strong className="text-zinc-200">vape store in Jaipur</strong>. We carry a curated range of factory-sealed{" "}
                  <Link href="/categories/disposable-vapes-jaipur" className="font-semibold text-orange-400 hover:underline">
                    disposable vapes
                  </Link>
                  ,{" "}
                  <Link href="/categories/pod-systems-jaipur" className="font-semibold text-orange-400 hover:underline">
                    refillable pod systems
                  </Link>
                  ,{" "}
                  <Link href="/categories/starter-kits-jaipur" className="font-semibold text-orange-400 hover:underline">
                    starter kits
                  </Link>
                  , and{" "}
                  <Link href="/categories/nicotine-salts-e-liquids-jaipur" className="font-semibold text-orange-400 hover:underline">
                    premium 30ml nicotine salts
                  </Link>{" "}
                  with transparent specifications and scannable{" "}
                  <Link href="/verify" className="font-semibold text-orange-400 hover:underline">
                    QR authentication
                  </Link>
                  .
                </p>
                <p>
                  Our Jaipur catalog carries sought-after international hardware and flavors from{" "}
                  <strong className="text-zinc-200">
                    Elf Bar, Lost Mary, Uwell Caliburn, Vaporesso, Geekvape, Nasty Bolt, VOOPOO, iGET, and Pod Salt
                  </strong>
                  . Whether you need leak-resistant refillable pods, high-puff disposables, or{" "}
                  <Link href="/categories/coils-and-pods-jaipur" className="font-semibold text-orange-400 hover:underline">
                    OEM mesh replacement coils
                  </Link>
                  , every unit is checked for seal integrity prior to dispatch.
                </p>
                <p>
                  We serve verified 18+ adult vapers across Jaipur—including{" "}
                  <Link href="/locations/malviya-nagar" className="text-zinc-200 hover:text-orange-400">
                    Malviya Nagar
                  </Link>
                  ,{" "}
                  <Link href="/locations/vaishali-nagar" className="text-zinc-200 hover:text-orange-400">
                    Vaishali Nagar
                  </Link>
                  ,{" "}
                  <Link href="/locations/c-scheme" className="text-zinc-200 hover:text-orange-400">
                    C-Scheme
                  </Link>
                  ,{" "}
                  <Link href="/locations/raja-park" className="text-zinc-200 hover:text-orange-400">
                    Raja Park
                  </Link>
                  ,{" "}
                  <Link href="/locations/mansarovar" className="text-zinc-200 hover:text-orange-400">
                    Mansarovar
                  </Link>
                  , Bani Park, MI Road, Jagatpura, and Tonk Road—with same-day local dispatch options and discreet, plain-box packaging.
                </p>
              </div>

              {/* Shop by Category Hub Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {categoryHubs.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    className="rounded-xl border border-zinc-800 bg-[#0D0D13] px-3.5 py-2 text-xs font-bold text-zinc-200 transition hover:border-orange-500/45 hover:text-orange-400"
                  >
                    {cat.category} &rsaquo;
                  </Link>
                ))}
              </div>
            </div>

            {/* Right 3 Stacked Feature Cards */}
            <div className="space-y-4 lg:col-span-5">
              <article className="flex items-start gap-4 rounded-2xl border border-zinc-800/90 bg-[#0C0C12] p-5 transition hover:border-orange-500/40">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">100% Authentic</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Original sealed hardware and e-liquids sourced with verifiable scratch-and-scan manufacturer QR codes.
                  </p>
                </div>
              </article>

              <article className="flex items-start gap-4 rounded-2xl border border-zinc-800/90 bg-[#0C0C12] p-5 transition hover:border-orange-500/40">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                  <Zap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Same-Day Support</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Fast responses for stock verification and same-day express dispatch across Jaipur pin codes.
                  </p>
                </div>
              </article>

              <article className="flex items-start gap-4 rounded-2xl border border-zinc-800/90 bg-[#0C0C12] p-5 transition hover:border-orange-500/40">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Curated Range</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Popular pod kits, disposables, coils, and imported nicotine salts organized for fast Jaipur fulfillment.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Showcase Strip (#brands) */}
      <section
        id="brands"
        aria-labelledby="brands-heading"
        className="scroll-mt-28 border-b border-zinc-900 bg-[#060608] py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
                Original International Brands
              </p>
              <h2
                id="brands-heading"
                className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Verified Brands Stocked in Jaipur
              </h2>
            </div>
            <Link
              href="/brands"
              className="text-xs font-bold text-orange-400 hover:text-orange-300"
            >
              Browse All {allBrands.length} Brands &rsaquo;
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
            {brandList.map((brand) => (
              <Link
                key={brand.name}
                href={`/brands/${getBrandSlug(brand.name)}`}
                className="group flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#0B0B10] p-3.5 text-center transition hover:border-orange-500/50 hover:bg-[#111118]"
              >
                <span className="text-xs font-black tracking-wider text-white group-hover:text-orange-400">
                  {brand.name}
                </span>
                <span className="mt-1.5 text-[10px] leading-snug text-zinc-500">
                  {brand.note}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
