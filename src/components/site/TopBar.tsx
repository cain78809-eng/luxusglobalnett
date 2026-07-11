import { Mail, Phone, MapPin } from "lucide-react";
import { PHONE, EMAIL, ADDRESS } from "@/lib/data";

export function TopBar() {
  return (
    <div className="hidden md:block border-b border-primary/10 bg-primary text-primary-foreground/90 text-xs">
      <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between gap-6">
        <div className="flex items-center gap-1.5 min-w-0">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
          <span className="truncate">{ADDRESS}</span>
        </div>
        <div className="flex items-center gap-5 shrink-0">
          <a href={`tel:${PHONE}`} className="flex items-center gap-1.5 hover:text-gold transition">
            <Phone className="h-3.5 w-3.5" /> {PHONE}
          </a>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-1.5 hover:text-gold transition">
            <Mail className="h-3.5 w-3.5" /> {EMAIL}
          </a>
        </div>
      </div>
    </div>
  );
}
