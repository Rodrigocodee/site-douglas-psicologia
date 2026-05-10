import { MessageCircle } from "lucide-react";

const WhatsAppFab = () => (
  <a
    href="https://wa.me/5521981075885"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar pelo WhatsApp"
    className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 group"
  >
    <span className="absolute inset-0 rounded-full bg-whatsapp/40 animate-ping" aria-hidden />
    <span className="relative flex items-center gap-2 bg-whatsapp text-whatsapp-foreground rounded-full pl-4 pr-5 py-3.5 shadow-elegant transition-soft group-hover:scale-105">
      <MessageCircle size={22} strokeWidth={2.2} />
      <span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
    </span>
  </a>
);

export default WhatsAppFab;
