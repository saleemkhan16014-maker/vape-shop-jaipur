import { Clock, EyeOff, Headset, PackageCheck, QrCode, ShieldCheck } from "lucide-react";

const jaipurStandards = [
  {
    icon: QrCode,
    tag: "QR Verification",
    title: "Batch & Hologram Authenticity",
    body: "Every sealed box includes the manufacturer's original security scratch panel so Jaipur buyers can verify authenticity on the official brand website before opening.",
  },
  {
    icon: PackageCheck,
    tag: "Order Inspection",
    title: "Tamper-Evident Plain Packaging",
    body: "All Jaipur dispatches leave in unbranded, tamper-sealed outer boxes without external labels, keeping your order private from dispatch to doorstep.",
  },
  {
    icon: Headset,
    tag: "Jaipur Guidance",
    title: "Coil & Pod Compatibility Help",
    body: "Unsure whether your Caliburn, XROS, or Argus kit takes 0.6Ω or 0.8Ω pods? Our Jaipur support desk confirms exact cartridge and e-liquid pairing before dispatch.",
  },
];

const whyJaipurCards = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Guaranteed",
    body: "Scan the security hologram scratch sticker on every product package directly on official manufacturer portals.",
  },
  {
    icon: Clock,
    title: "Same-Day Jaipur Express",
    body: "Our local Jaipur courier network dispatches confirmed 18+ orders across Malviya Nagar, Vaishali Nagar, C-Scheme & city zones the same day.",
  },
  {
    icon: EyeOff,
    title: "100% Discreet Packaging",
    body: "Orders are packed in completely plain, secure, unbranded packaging with tamper seals to protect customer privacy.",
  },
];

export function JaipurStandardsSection() {
  return (
    <>
      {/* Jaipur Buyer Standards Section (Preserves Template Screenshot 5 3-Card Layout without Fake Testimonials) */}
      <section
        aria-labelledby="standards-heading"
        className="border-b border-zinc-900 bg-[#060608] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
              Jaipur Quality Standards
            </p>
            <h2
              id="standards-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Built for Vapers Across Jaipur
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400">
              Transparent product verification, local Jaipur pin-code coverage, and strict 18+ age-gated fulfillment on every order.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {jaipurStandards.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 transition hover:border-orange-500/45"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[11px] font-bold text-orange-400">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.tag}
                      </span>
                      <span className="text-[11px] font-semibold text-zinc-500">Jaipur</span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.body}</p>
                  </div>
                  <p className="mt-5 border-t border-zinc-800/80 pt-3.5 text-xs font-semibold text-zinc-300">
                    Verified Jaipur Fulfillment Standard
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section (Matches Screenshot 6) */}
      <section
        aria-labelledby="why-jaipur-heading"
        className="border-b border-zinc-900 bg-[#07070A] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
              Unmatched Quality
            </p>
            <h2
              id="why-jaipur-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Why Choose Vape Shop Jaipur
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-zinc-400">
              Every single piece is backed by our zero-counterfeit guarantee and genuine manufacturer QR verification.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {whyJaipurCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 transition hover:border-orange-500/45"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{card.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
