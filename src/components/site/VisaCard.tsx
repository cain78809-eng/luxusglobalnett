import { Link } from "@tanstack/react-router";
import type { Visa } from "@/lib/data";
import { formatPKR } from "@/lib/data";

export function VisaCard({ visa }: { visa: Visa }) {
  return (
    <Link
      to="/visas/$slug"
      params={{ slug: visa.slug }}
      className="group flex flex-col rounded-2xl bg-card border border-border p-5 hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full overflow-hidden ring-2 ring-gold/60 ring-offset-2 ring-offset-card bg-secondary shrink-0 grid place-items-center">
          <img
            src={`https://flagcdn.com/${visa.iso}.svg`}
            alt={`${visa.country} flag`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="font-display font-semibold text-foreground truncate">{visa.country}</div>
          <div className="text-xs text-muted-foreground truncate">{visa.type}</div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-border flex items-end justify-between text-xs">
        <div>
          <div className="uppercase tracking-widest text-[10px] text-muted-foreground">Processing</div>
          <div className="text-foreground/80 font-medium">{visa.processing}</div>
        </div>
        <div className="text-right">
          <div className="uppercase tracking-widest text-[10px] text-muted-foreground">From</div>
          <div className="font-display text-base font-semibold text-primary">{formatPKR(visa.startingPrice)}</div>
        </div>
      </div>
    </Link>
  );
}
