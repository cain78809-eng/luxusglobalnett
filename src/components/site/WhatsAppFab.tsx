import { MessageCircle } from "lucide-react";
import { WHATSAPP } from "@/lib/data";

export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: "fixed",
        right: "max(1.25rem, env(safe-area-inset-right))",
        bottom: "max(1.25rem, env(safe-area-inset-bottom))",
      }}
      className="z-50 h-14 w-14 rounded-full bg-emerald-600 text-white grid place-items-center shadow-lg ring-4 ring-emerald-600/15 hover:scale-105 transition"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
