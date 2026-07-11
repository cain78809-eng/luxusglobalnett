import { MessageCircle } from "lucide-react";
import { WHATSAPP } from "@/lib/data";

export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-emerald-600 text-white grid place-items-center shadow-lg hover:scale-105 transition"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
