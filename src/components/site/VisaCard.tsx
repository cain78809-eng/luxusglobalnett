import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Visa } from "@/lib/data";
import { formatPKR } from "@/lib/data";

export function VisaCard({ visa }: { visa: Visa }) {
  return (
    <Link
      to="/visas/$slug"
      params={{ slug: visa.slug }}
      aria-label={`${visa.country} ${visa.type} visa — from ${formatPKR(visa.startingPrice)}`}
      className="group relative flex h-full flex-col rounded-2xl bg-card border border-border p-5 hover:border-primary/30 hover:shadow-[0_16px_36px_-24px_rgba(3,34,54,0.3)] hover:-translate-y-0.5 transition-all duration-300 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <span
        aria-hidden="true"
        className="absolute top-4 right-4 h-8 w-8 rounded-full bg-secondary text-primary grid place-items-center opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition"
      >
        <ArrowUpRight className="h-4 w-4" />
      </span>
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full overflow-hidden ring-2 ring-gold/60 ring-offset-2 ring-offset-card bg-secondary shrink-0 grid place-items-center">
          <img
            src={`https://flagcdn.com/${visa.iso}.svg`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="font-display font-semibold text-foreground truncate">{visa.country}</div>
          <div className="text-xs text-muted-foreground truncate">{visa.type}</div>
        </div>
      </div>
      <div className="mt-auto pt-4 mt-4 border-t border-border flex items-end justify-between text-xs">
        <div>
          <div className="uppercase tracking-widest text-[10px] text-muted-foreground">Processing</div>
          <div className="text-foreground/80 font-medium">{visa.processing}</div>
        </div>
        <div className="text-right">
          <div className="uppercase tracking-widest text-[10px] text-muted-foreground">From</div>
          <div className="font-display text-base font-semibold text-primary tabular-nums">{formatPKR(visa.startingPrice)}</div>
        </div>
      </div>
    </Link>
  );
}
