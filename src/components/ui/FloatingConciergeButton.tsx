"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsappHref, siteConfig } from "@/config/seo";

export function FloatingConciergeButton() {
  const href = getWhatsappHref();
  const isExternal = Boolean(siteConfig.whatsappNumber);

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={
        isExternal
          ? "Chat with Vape Shop Jaipur on WhatsApp"
          : "Contact Vape Shop Jaipur Concierge"
      }
      className="orange-glow-btn fixed right-4 bottom-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-orange-500 px-5 py-3 text-sm font-extrabold text-black transition duration-200 hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{isExternal ? "Chat on WhatsApp" : "Jaipur Concierge"}</span>
      <span className="h-2 w-2 rounded-full bg-black/70" aria-hidden="true" />
    </a>
  );
}
