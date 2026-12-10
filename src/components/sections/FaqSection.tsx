import { ChevronDown } from "lucide-react";
import { jaipurFaqs } from "@/config/jaipur";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-28 border-b border-zinc-900 bg-[#060608] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold tracking-[0.2em] text-orange-400 uppercase">
            Got Questions?
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-2.5 text-sm text-zinc-400">
            Clear answers on Jaipur dispatch, authenticity verification, and 18+ ordering.
          </p>
        </div>

        <div className="mt-9 space-y-3">
          {jaipurFaqs.map((faq, index) => (
            <details
              key={faq.question}
              open={index === 0}
              className="group rounded-2xl border border-zinc-800/90 bg-[#0B0B10] transition open:border-orange-500/45"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-white marker:hidden sm:text-base">
                <span>{faq.question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-orange-400 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-zinc-800/70 px-5 pt-3 pb-4 text-sm leading-relaxed text-zinc-400">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
