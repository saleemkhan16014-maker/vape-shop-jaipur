import { MessageCircle } from "lucide-react";
import { getWhatsappHref } from "@/config/seo";

export function ContactCtaSection() {
  const directWhatsappHref = getWhatsappHref();

  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="bg-[#07070B] pt-14 sm:pt-16"
    >
      {/* Top Centered CTA Banner (Matches Template Screenshot 8) */}
      <div className="mx-auto max-w-4xl px-4 pb-14 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
          Ready to Order in Jaipur?
        </p>
        <h2
          id="cta-heading"
          className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
        >
          Get Jaipur&apos;s Best Vapes Today.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
          Contact our dedicated Jaipur support team via WhatsApp for instant ordering, live stock inquiries, or pod and flavor recommendations.
        </p>

        <div className="mt-7 flex justify-center">
          <a
            href={directWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="orange-glow-btn inline-flex items-center gap-2.5 rounded-xl bg-orange-500 px-7 py-3.5 text-sm font-extrabold text-black transition hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
          >
            <MessageCircle className="h-4 w-4 fill-black" aria-hidden="true" />
            <span>Connect on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Bottom Jaipur Concierge Strip */}
      <div className="border-t border-zinc-900 bg-[#0A0A0E] py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/10 text-orange-400">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">
                Looking for a specific device, puff count, or flavor in Jaipur?
              </p>
              <p className="text-xs text-zinc-400">
                Our Jaipur concierge responds within minutes on WhatsApp with stock confirmation and same-day dispatch.
              </p>
            </div>
          </div>
          <a
            href={directWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="orange-glow-btn inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-extrabold text-black transition hover:bg-orange-400"
          >
            <MessageCircle className="h-3.5 w-3.5 fill-black" aria-hidden="true" />
            <span>Chat with Jaipur Concierge</span>
          </a>
        </div>
      </div>
    </section>
  );
}
