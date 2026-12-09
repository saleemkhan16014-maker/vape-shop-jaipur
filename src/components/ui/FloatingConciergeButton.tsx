"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsappHref } from "@/config/seo";

export function FloatingConciergeButton() {
  const href = getWhatsappHref();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vape Shop Jaipur on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2.5 rounded-full border-2 border-orange-500 bg-[#0A0A0E]/95 py-2 pr-4 pl-2.5 text-sm font-extrabold text-white shadow-[0_0_28px_rgba(255,107,0,0.45)] backdrop-blur-md transition duration-200 hover:scale-[1.03] hover:bg-orange-500 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 sm:right-6 sm:bottom-6"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-black">
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      </span>
      <span>Chat on WhatsApp</span>
      <span
        className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_8px_#ff6b00]"
        aria-hidden="true"
      />
    </a>
  );
}
