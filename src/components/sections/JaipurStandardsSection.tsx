import { Clock, EyeOff, ShieldCheck } from "lucide-react";

const whyJaipurCards = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Guaranteed",
    body: "Scan the security hologram scratch sticker on every product package directly on official manufacturer portals.",
  },
  {
    icon: Clock,
    title: "2-4 Hrs Express Delivery",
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
            Why <span className="text-orange-500">Vape Shop Jaipur</span> Is Jaipur&apos;s Preferred Choice
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-zinc-400">
            Every order from our online vape store in Jaipur is backed by a zero-counterfeit guarantee, same-day local dispatch, and genuine manufacturer QR verification.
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
  );
}
