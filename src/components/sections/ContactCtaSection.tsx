"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { catalogProducts } from "@/config/catalog";
import { jaipurHubs } from "@/config/jaipur";
import { getWhatsappHref, siteConfig } from "@/config/seo";

export function ContactCtaSection() {
  const [name, setName] = useState("");
  const [jaipurArea, setJaipurArea] = useState(jaipurHubs[0].name);
  const [pinCode, setPinCode] = useState("");
  const [productInterest, setProductInterest] = useState(catalogProducts[0].name);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [submittedNote, setSubmittedNote] = useState("");

  const isExternalWhatsapp = Boolean(siteConfig.whatsappNumber);
  const directWhatsappHref = getWhatsappHref();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmittedNote("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!ageConfirmed) {
      setError("You must confirm you are 18 years or older to submit a Jaipur stock inquiry.");
      return;
    }

    const summary = `Hello Vape Shop Jaipur, my name is ${name.trim()}. Area: ${jaipurArea}${
      pinCode.trim() ? ` (${pinCode.trim()})` : ""
    }. Interested in: ${productInterest}. I confirm I am 18+.`;

    if (siteConfig.whatsappNumber) {
      const targetUrl = getWhatsappHref(summary);
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      setSubmittedNote("Opened your pre-filled Jaipur inquiry in WhatsApp.");
      return;
    }

    setSubmittedNote(
      `Inquiry prepared for ${jaipurArea}: "${productInterest}". Connect your confirmed business WhatsApp or email in NEXT_PUBLIC_WHATSAPP_NUMBER / NEXT_PUBLIC_CONTACT_EMAIL to route live orders.`
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="bg-[#07070B] pt-14 sm:pt-16"
    >
      {/* Top Centered CTA Banner (Matches Screenshot 8) */}
      <div className="mx-auto max-w-4xl px-4 pb-12 text-center sm:px-6 lg:px-8">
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
          Contact our Jaipur support team for real-time stock confirmation, QR authenticity checks, and neighborhood dispatch details.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={directWhatsappHref}
            target={isExternalWhatsapp ? "_blank" : undefined}
            rel={isExternalWhatsapp ? "noopener noreferrer" : undefined}
            className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-extrabold text-black transition hover:bg-orange-400"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{isExternalWhatsapp ? "Connect on WhatsApp" : "Send Jaipur Inquiry Below"}</span>
          </a>
          {siteConfig.contactEmail && (
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#0C0C12] px-5 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-orange-500/50 hover:text-white"
            >
              <Mail className="h-4 w-4 text-orange-400" aria-hidden="true" />
              <span>{siteConfig.contactEmail}</span>
            </a>
          )}
        </div>
      </div>

      {/* Accessible Jaipur Stock Inquiry Form */}
      <div className="mx-auto max-w-4xl px-4 pb-14 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-2 border-b border-zinc-800 pb-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-white">Jaipur Stock &amp; Dispatch Inquiry</h3>
              <p className="text-xs text-zinc-400">
                WhatsApp: <strong className="text-orange-400">{siteConfig.whatsappDisplay}</strong> • Service Hours: {siteConfig.serviceHours}
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[11px] font-bold text-orange-400">
              Jaipur Only • 18+
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inquiry-name" className="block text-xs font-semibold text-zinc-300">
                Full Name
              </label>
              <input
                id="inquiry-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-[#060608] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="inquiry-area" className="block text-xs font-semibold text-zinc-300">
                Jaipur Neighborhood
              </label>
              <select
                id="inquiry-area"
                name="jaipurArea"
                value={jaipurArea}
                onChange={(e) => setJaipurArea(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-[#060608] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
              >
                {jaipurHubs.map((hub) => (
                  <option key={hub.slug} value={hub.name}>
                    {hub.name} ({hub.pinCodes[0]})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="inquiry-pincode" className="block text-xs font-semibold text-zinc-300">
                Jaipur Pin Code (Optional)
              </label>
              <input
                id="inquiry-pincode"
                name="pinCode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ""))}
                placeholder="e.g. 302017"
                className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-[#060608] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="inquiry-product" className="block text-xs font-semibold text-zinc-300">
                Device or Brand Interest
              </label>
              <select
                id="inquiry-product"
                name="productInterest"
                value={productInterest}
                onChange={(e) => setProductInterest(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-[#060608] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
              >
                {catalogProducts.map((product) => (
                  <option key={product.slug} value={product.name}>
                    {product.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5">
            <input
              id="inquiry-age-confirm"
              type="checkbox"
              checked={ageConfirmed}
              onChange={(e) => setAgeConfirmed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-zinc-700 bg-[#060608] accent-orange-500"
            />
            <label htmlFor="inquiry-age-confirm" className="text-xs leading-relaxed text-zinc-300">
              I confirm that I am 18 years or older and understand that age verification is required prior to fulfillment in Jaipur. No personal data is stored on public servers.
            </label>
          </div>

          {error && (
            <p role="alert" className="mt-3 text-xs font-semibold text-orange-400">
              {error}
            </p>
          )}

          {submittedNote && (
            <p
              role="status"
              className="mt-3 flex items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 p-3 text-xs font-medium text-orange-300"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{submittedNote}</span>
            </p>
          )}

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              className="orange-glow-btn inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-xs font-extrabold text-black uppercase transition hover:bg-orange-400"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Request Jaipur Stock Confirmation</span>
            </button>
          </div>
        </form>
      </div>

      {/* Bottom Jaipur Concierge Strip (Matches Screenshot 8) */}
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
                Our Jaipur concierge helps with live stock confirmation, coil compatibility, and neighborhood dispatch.
              </p>
            </div>
          </div>
          <a
            href={directWhatsappHref}
            target={isExternalWhatsapp ? "_blank" : undefined}
            rel={isExternalWhatsapp ? "noopener noreferrer" : undefined}
            className="orange-glow-btn inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-extrabold text-black transition hover:bg-orange-400"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Chat with Jaipur Concierge</span>
          </a>
        </div>
      </div>
    </section>
  );
}
