"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Search, ShieldCheck, Truck } from "lucide-react";
import { jaipurHubs, jaipurPinCodeMap } from "@/config/jaipur";

export function TrustAndZones() {
  const [selectedHubSlug, setSelectedHubSlug] = useState<string | null>(null);
  const [showPinChecker, setShowPinChecker] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinStatus, setPinStatus] = useState<{
    type: "idle" | "success" | "invalid";
    message: string;
  }>({ type: "idle", message: "" });

  const selectedHub = jaipurHubs.find((h) => h.slug === selectedHubSlug) ?? null;

  const handlePinCheck = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = pinInput.replace(/\D/g, "").slice(0, 6);
    if (cleaned.length !== 6) {
      setPinStatus({
        type: "invalid",
        message: "Please enter a valid 6-digit Jaipur pin code (for example: 302017 or 302021).",
      });
      return;
    }

    const mappedArea = jaipurPinCodeMap[cleaned];
    if (mappedArea) {
      setPinStatus({
        type: "success",
        message: `Serviceable in Jaipur (${cleaned}): ${mappedArea} — Same-day express dispatch available for 18+ verified orders.`,
      });
      return;
    }

    if (cleaned.startsWith("302")) {
      setPinStatus({
        type: "success",
        message: `Jaipur Pin Code ${cleaned} is within our Jaipur metro coverage zone. Contact concierge to confirm dispatch slot.`,
      });
      return;
    }

    setPinStatus({
      type: "invalid",
      message: `Pin code ${cleaned} appears outside Jaipur metro (302xxx). Vape Shop Jaipur serves Jaipur city neighborhoods only.`,
    });
  };

  return (
    <>
      {/* Trust & Intro Strip (Matches Screenshot 2 Top) */}
      <section
        aria-labelledby="jaipur-trust-heading"
        className="border-b border-zinc-900 bg-[#060608] py-12 sm:py-16"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#0D0D12] px-3.5 py-1.5 text-xs font-semibold text-zinc-200">
              <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
              <span>100% Genuine Vape Shop</span>
              <span className="text-zinc-600" aria-hidden="true">•</span>
              <span className="text-orange-400">Jaipur Express Hub</span>
            </p>

            <h1
              id="jaipur-trust-heading"
              className="mt-5 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl"
            >
              Vape Shop Jaipur —{" "}
              <span className="text-orange-500">Jaipur&apos;s most trusted vape destination.</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              100% authentic imported disposable vapes, refillable pod systems, starter kits, and premium nicotine salts with discreet same-day doorstep dispatch across Jaipur.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#products"
                className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-extrabold text-black transition hover:bg-orange-400"
              >
                <span>Explore Bestsellers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#locations"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0E0E14] px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-orange-500/50 hover:text-white"
              >
                <Truck className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span>Delivery Zones</span>
              </Link>
            </div>
          </div>

          {/* 3 Stat Cards (Zero fabricated stats) */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:w-[430px] lg:shrink-0">
            <div className="rounded-2xl border border-zinc-800/90 bg-[#0C0C11] p-3 text-center sm:p-5">
              <p className="text-lg font-extrabold text-orange-500 sm:text-2xl">100%</p>
              <p className="mt-1 text-[11px] font-medium text-zinc-400 sm:text-xs">QR Verified</p>
            </div>
            <div className="rounded-2xl border border-zinc-800/90 bg-[#0C0C11] p-3 text-center sm:p-5">
              <p className="text-base font-extrabold text-white sm:text-2xl">Same-Day</p>
              <p className="mt-1 text-[11px] font-medium text-zinc-400 sm:text-xs">Jaipur Dispatch</p>
            </div>
            <div className="rounded-2xl border border-zinc-800/90 bg-[#0C0C11] p-3 text-center sm:p-5">
              <p className="text-lg font-extrabold text-white sm:text-2xl">12 Hubs</p>
              <p className="mt-1 text-[11px] font-medium text-zinc-400 sm:text-xs">Jaipur Zones</p>
            </div>
          </div>
        </div>
      </section>

      {/* Jaipur Neighborhoods Delivery Coverage Strip (Matches Screenshot 2 Bottom) */}
      <section
        id="locations"
        aria-labelledby="jaipur-locations-heading"
        className="border-b border-zinc-900 bg-[#09090D] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-orange-400 uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Express Jaipur Dispatch Coverage</span>
              </p>
              <h2
                id="jaipur-locations-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Same-Day Delivery Across Jaipur Neighborhoods
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedHubSlug(null)}
                className="rounded-xl border border-zinc-800 bg-[#111118] px-4 py-2.5 text-xs font-bold text-zinc-200 transition hover:border-orange-500/40 hover:text-orange-400"
              >
                All {jaipurHubs.length} Hubs &rsaquo;
              </button>
              <button
                type="button"
                onClick={() => setShowPinChecker((prev) => !prev)}
                aria-expanded={showPinChecker}
                className="orange-glow-btn rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-extrabold text-black transition hover:bg-orange-400"
              >
                Check My Pin Code
              </button>
            </div>
          </div>

          {/* Interactive Jaipur Pin Code Checker Panel */}
          {showPinChecker && (
            <div className="mt-6 rounded-2xl border border-orange-500/35 bg-[#0E0E14] p-5">
              <form
                onSubmit={handlePinCheck}
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <label htmlFor="jaipur-pincode-input" className="text-xs font-semibold text-zinc-200 sm:min-w-44">
                  Enter Jaipur Pin Code (302xxx):
                </label>
                <div className="flex flex-1 gap-2.5">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500"
                      aria-hidden="true"
                    />
                    <input
                      id="jaipur-pincode-input"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder="e.g. 302017 (Malviya Nagar), 302021 (Vaishali Nagar)"
                      className="w-full rounded-xl border border-zinc-800 bg-[#060608] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-extrabold text-black transition hover:bg-orange-400"
                  >
                    Verify Zone
                  </button>
                </div>
              </form>
              {pinStatus.type !== "idle" && (
                <p
                  role="status"
                  className={`mt-3 flex items-center gap-2 text-xs font-medium ${
                    pinStatus.type === "success" ? "text-orange-400" : "text-zinc-300"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{pinStatus.message}</span>
                </p>
              )}
            </div>
          )}

          {/* Neighborhood Pills Grid */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {jaipurHubs.map((hub) => {
              const isSelected = selectedHubSlug === hub.slug;
              return (
                <button
                  key={hub.slug}
                  type="button"
                  onClick={() => setSelectedHubSlug(isSelected ? null : hub.slug)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                    isSelected
                      ? "border-orange-500 bg-orange-500/15 text-orange-300"
                      : "border-zinc-800 bg-[#0D0D13] text-zinc-300 hover:border-orange-500/40 hover:text-white"
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                  <span>{hub.name}</span>
                  <span className="text-zinc-500">({hub.pinCodes[0]})</span>
                </button>
              );
            })}
          </div>

          {selectedHub && (
            <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-orange-500/30 bg-[#0E0E14] p-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-white">
                    {selectedHub.name} Express Hub • Pin {selectedHub.pinCodes.join(", ")}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Serving {selectedHub.landmarks} with {selectedHub.dispatchWindow.toLowerCase()} &amp; discreet packaging.
                  </p>
                </div>
              </div>
              <Link
                href={`/locations/${selectedHub.slug}`}
                className="shrink-0 rounded-xl bg-orange-500 px-4 py-2 text-xs font-extrabold text-black transition hover:bg-orange-400"
              >
                Open {selectedHub.name} Hub &rsaquo;
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
