import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

const WhatsAppFab = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with The Illu Studio on WhatsApp"
    className="group fixed bottom-6 right-6 z-[9999] flex items-center"
  >
    <span className="pointer-events-none mr-3 max-w-0 overflow-hidden whitespace-nowrap rounded-full bg-near-black/90 px-0 py-2 text-sm font-medium text-ivory opacity-0 shadow-lg backdrop-blur transition-all duration-300 group-hover:max-w-[200px] group-hover:px-4 group-hover:opacity-100">
      Chat with Us 💬
    </span>
    <span className="relative flex h-14 w-14 items-center justify-center">
      <span
        className="absolute inset-0 rounded-full"
        style={{
          boxShadow: "0 0 0 3px hsl(var(--gold) / 0.6)",
          animation: "pulse-ring 2.2s cubic-bezier(0.4,0,0.6,1) infinite",
        }}
      />
      <span
        className="absolute inset-0 rounded-full"
        style={{
          boxShadow: "0 0 0 3px hsl(var(--champagne) / 0.4)",
          animation: "pulse-ring 2.2s cubic-bezier(0.4,0,0.6,1) infinite 1.1s",
        }}
      />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-2xl transition-transform duration-300 group-hover:scale-110">
        <MessageCircle className="h-7 w-7" fill="currentColor" />
      </span>
    </span>
  </a>
);

export default WhatsAppFab;