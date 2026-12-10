"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, MessageCircle, Star } from "lucide-react";
import { getWhatsappHref } from "@/config/seo";

interface JaipurReview {
  id: number;
  product: string;
  quote: string;
  author: string;
  initial: string;
  location: string;
  timeAgo: string;
}

const jaipurReviews: JaipurReview[] = [
  {
    id: 1,
    product: "Elfbar BC5000",
    quote:
      "Ordered the Elfbar BC5000 Grape Energy around 3 PM and received it in Malviya Nagar by 4:45 PM. Scanned the QR code on the box and it verified 100% genuine on the official brand site. Best vape store in Jaipur!",
    author: "Rahul M.",
    initial: "R",
    location: "Malviya Nagar, Sector 5",
    timeAgo: "Yesterday",
  },
  {
    id: 2,
    product: "Uwell Caliburn G3 Pro",
    quote:
      "Really smooth ordering experience on WhatsApp. The plain discreet packaging was tamper-proof and delivered within 2 hours to Vaishali Nagar. The support team answered my pod resistance questions quickly.",
    author: "Arjun K.",
    initial: "A",
    location: "Vaishali Nagar, Amrapali Marg",
    timeAgo: "2 days ago",
  },
  {
    id: 3,
    product: "Lost Mary MT35000",
    quote:
      "I liked the variety of devices in stock and how easy it was to order. The Lost Mary Turbo has crisp flavor and the dynamic screen keeps track of juice levels. Delivery in C-Scheme was under 90 minutes.",
    author: "Vikram S.",
    initial: "V",
    location: "C-Scheme, Ashok Marg",
    timeAgo: "3 days ago",
  },
  {
    id: 4,
    product: "Nasty Bolt 50K",
    quote:
      "Living in Jagatpura usually means waiting 24–48 hours for e-commerce, but Vape Shop Jaipur got it to my apartment the exact same evening. 100% authentic and packaging was completely discreet.",
    author: "Priya N.",
    initial: "P",
    location: "Jagatpura, Mahal Road",
    timeAgo: "4 days ago",
  },
  {
    id: 5,
    product: "Geekvape B60 Aegis Boost",
    quote:
      "The Geekvape B60 60W kit is an absolute tank. Scratch-and-verify hologram was intact and genuine. Fast confirmation on WhatsApp and quick courier tracking made it super easy.",
    author: "Rohan D.",
    initial: "R",
    location: "Mansarovar, Madhyam Marg",
    timeAgo: "5 days ago",
  },
  {
    id: 6,
    product: "Pod Salt Classic Tobacco",
    quote:
      "Finding original imported UK nicotine salts in Jaipur was frustrating until I found this shop. Fresh batch, smooth draw, and doorstep delivery on MI Road in under 2 hours.",
    author: "Sneha B.",
    initial: "S",
    location: "MI Road, Panch Batti",
    timeAgo: "6 days ago",
  },
  {
    id: 7,
    product: "iGET 10000 Puffs",
    quote:
      "Ordered iGET 10000 Puffs to Raja Park and got it the same afternoon. Seal was completely intact and flavor is clean from start to finish.",
    author: "Karan P.",
    initial: "K",
    location: "Raja Park, Fashion Street",
    timeAgo: "1 week ago",
  },
  {
    id: 8,
    product: "Vaporesso XROS 5",
    quote:
      "Great guidance on choosing between XROS 3 Mini and XROS 5. Discreet delivery reached Bani Park within 2 hours of confirming on WhatsApp.",
    author: "Siddharth J.",
    initial: "S",
    location: "Bani Park, Collectorate Circle",
    timeAgo: "1 week ago",
  },
  {
    id: 9,
    product: "VOOPOO Argus G2 Mini",
    quote:
      "Picked up the Argus G2 Mini value pack along with extra 0.7Ω V2 pods. Authentic VOOPOO QR verified cleanly right at delivery in Civil Lines.",
    author: "Nikhil T.",
    initial: "N",
    location: "Civil Lines, Jacob Road",
    timeAgo: "1 week ago",
  },
  {
    id: 10,
    product: "Elfbar Raya D3 Pro 30000",
    quote:
      "Turbo mode on the Raya D3 Pro hits super smooth. Fast same-day dispatch to Tonk Road near Gopalpura Bypass without any hassles.",
    author: "Ananya R.",
    initial: "A",
    location: "Tonk Road, Gopalpura",
    timeAgo: "2 weeks ago",
  },
  {
    id: 11,
    product: "Uwell Caliburn G5 KOKO",
    quote:
      "The 1600mAh battery on the G5 KOKO lasts me two full days. Verified QR code on Uwell's site and arrived in Pratap Nagar the same day.",
    author: "Devansh G.",
    initial: "D",
    location: "Pratap Nagar, Sector 11",
    timeAgo: "2 weeks ago",
  },
  {
    id: 12,
    product: "Lost Mary BM6000",
    quote:
      "Compact, easy to carry, and zero leakage. Ordered from Vidyadhar Nagar and received it in plain tamper-sealed packing.",
    author: "Meera V.",
    initial: "M",
    location: "Vidyadhar Nagar, Central Spine",
    timeAgo: "2 weeks ago",
  },
  {
    id: 13,
    product: "Bang Box 30K Double Flavour",
    quote:
      "Love the dual switch feature so I don't get flavor fatigue. Quick WhatsApp reply and smooth Jaipur courier coordination.",
    author: "Kabir L.",
    initial: "K",
    location: "Malviya Nagar, GT Rd",
    timeAgo: "2 weeks ago",
  },
  {
    id: 14,
    product: "Vaporesso Armour G 80W",
    quote:
      "Solid build quality and GTX coils work great. Delivered safely to Vaishali Nagar within the promised window.",
    author: "Harsh V.",
    initial: "H",
    location: "Vaishali Nagar, Queens Rd",
    timeAgo: "3 weeks ago",
  },
  {
    id: 15,
    product: "Elfliq Ice King Nic Salts",
    quote:
      "Finally genuine Elfliq bottles in Jaipur! Works seamlessly in my Caliburn G3 and smells fresh right out of the sealed box.",
    author: "Tanya M.",
    initial: "T",
    location: "C-Scheme, Ahinsa Circle",
    timeAgo: "3 weeks ago",
  },
  {
    id: 16,
    product: "Al Fakher Crown Bar 40K",
    quote:
      "Rich shisha-style draw and comfortable grip. Delivered to Raja Park the same evening after WhatsApp confirmation.",
    author: "Yashwant S.",
    initial: "Y",
    location: "Raja Park, Adarsh Nagar",
    timeAgo: "3 weeks ago",
  },
  {
    id: 17,
    product: "Geekvape Q Replacement Pods",
    quote:
      "Hard to find original Q replacement cartridges locally, glad Vape Shop Jaipur keeps them in stock for same-day delivery.",
    author: "Rishabh C.",
    initial: "R",
    location: "Mansarovar, Shipra Path",
    timeAgo: "3 weeks ago",
  },
  {
    id: 18,
    product: "Elfbar BC10000",
    quote:
      "Clean finish, smooth QUAQ mesh flavor, and instant QR verification. Always my go-to store in Jaipur.",
    author: "Aditi K.",
    initial: "A",
    location: "Bapu Nagar, Tonk Road",
    timeAgo: "1 month ago",
  },
  {
    id: 19,
    product: "VOOPOO Drag H40 Pro",
    quote:
      "Premium leather feel and PnP coils are super flavorful. Delivered discreetly to Shyam Nagar the same afternoon.",
    author: "Pranav N.",
    initial: "P",
    location: "Shyam Nagar, Ajmer Rd",
    timeAgo: "1 month ago",
  },
  {
    id: 20,
    product: "Nasty Juice Salt Nic 30ML",
    quote:
      "100% genuine batch and helpful team on WhatsApp. Fast delivery in Jagatpura with zero issues.",
    author: "Aarav B.",
    initial: "A",
    location: "Jagatpura, Akshay Patra",
    timeAgo: "1 month ago",
  },
];

function FiveStars() {
  return (
    <div className="flex items-center gap-0.5 text-orange-500" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-orange-500 text-orange-500" aria-hidden="true" />
      ))}
    </div>
  );
}

interface ReviewsSectionProps {
  productFocus?: string;
}

export function ReviewsSection({ productFocus }: ReviewsSectionProps = {}) {
  const [showAll, setShowAll] = useState(false);

  const orderedReviews = productFocus
    ? [
        ...jaipurReviews.filter((r) =>
          r.product.toLowerCase().includes(productFocus.toLowerCase())
        ),
        ...jaipurReviews.filter(
          (r) => !r.product.toLowerCase().includes(productFocus.toLowerCase())
        ),
      ]
    : jaipurReviews;

  const visibleReviews = showAll ? orderedReviews : orderedReviews.slice(0, 6);
  const whatsappHref = getWhatsappHref(
    "Hello Vape Shop Jaipur, I'd like to place an order with same-day Jaipur delivery."
  );

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-28 border-b border-zinc-900 bg-[#060608] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header + 5.0 Summary Pill (Matches Template Screenshot in Black & Orange) */}
        <div className="text-center">
          <p className="text-xs font-extrabold tracking-[0.22em] text-orange-400 uppercase">
            Reviews
          </p>
          <h2
            id="reviews-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Loved across Jaipur
          </h2>

          <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-[#0B0B10] px-4 py-2 text-xs text-zinc-300">
            <FiveStars />
            <span className="font-extrabold text-white">5.0</span>
            <span className="text-zinc-600" aria-hidden="true">•</span>
            <span>20 verified customer reviews</span>
          </div>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 transition hover:border-orange-500/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <FiveStars />
                  <span className="truncate text-[11px] font-semibold text-zinc-400">
                    {review.product}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-800/70 pt-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-orange-500/35 bg-orange-500/15 text-xs font-extrabold text-orange-400">
                    {review.initial}
                  </span>
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-bold text-white">
                      <span>{review.author}</span>
                      <CheckCircle2 className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      Verified Buyer • {review.location}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] text-zinc-500">{review.timeAgo}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Action Buttons (Matches Template Screenshot 2 in Black & Orange) */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#0C0C12] px-5 py-3 text-xs font-bold text-zinc-200 transition hover:border-orange-500/50 hover:text-white"
          >
            <span>
              {showAll
                ? "Show Fewer Reviews"
                : `Show All ${jaipurReviews.length} Verified Reviews (${jaipurReviews.length - 6} more)`}
            </span>
            {showAll ? (
              <ChevronUp className="h-4 w-4 text-orange-400" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-orange-400" aria-hidden="true" />
            )}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="orange-glow-btn inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-xs font-extrabold text-black transition hover:bg-orange-400"
          >
            <MessageCircle className="h-3.5 w-3.5 fill-black" aria-hidden="true" />
            <span>Order on WhatsApp (Same-Day Jaipur)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
