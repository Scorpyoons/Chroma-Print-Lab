import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function WhatsAppButton() {
  return (
    <a
      href={siteConfig.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-lg transition-transform hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-300"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      {/* Pulse ring */}
      <span
        className="absolute inset-0 animate-ping rounded-full bg-[#128C7E] opacity-25"
        aria-hidden="true"
      />
    </a>
  );
}
