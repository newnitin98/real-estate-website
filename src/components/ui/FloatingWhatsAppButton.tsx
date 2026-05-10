import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-data";

export function FloatingWhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat with us on WhatsApp"
      aria-label="Contact Freedom Playa on WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-3 rounded-full bg-fp-whatsapp px-4 py-3 text-sm font-semibold text-white shadow-float md:right-6 md:bottom-6"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
