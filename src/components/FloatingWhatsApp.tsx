"use client";

import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { whatsappLink, WHATSAPP_MESSAGES } from "@/lib/contact";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(WHATSAPP_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      data-cursor-hover
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-neo-cyan to-neo-blue text-neo-black shadow-[0_0_25px_rgba(34,211,238,0.45)] transition-transform duration-300 hover:scale-110"
    >
      <span className="absolute inset-0 rounded-full bg-neo-cyan/40 animate-ping" />
      <WhatsappIcon className="relative h-6 w-6" />
    </a>
  );
}
