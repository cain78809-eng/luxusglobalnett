import { Link } from "@tanstack/react-router";
import { MapPin, Calendar, ArrowUpRight } from "lucide-react";
import type { Package } from "@/lib/data";
import { formatPKR } from "@/lib/data";

export function PackageCard({ pkg }: { pkg: Package }) {
  const expired = pkg.badge === "Expired";
  return (
    <Link
      to="/packages/$slug"
      params={{ slug: pkg.slug }}
      aria-label={`${pkg.title} — ${pkg.days} days from ${formatPKR(pkg.price)}`}
      className="group flex h-full flex-col rounded-2xl bg-card border border-border overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_40px_-24px_rgba(3,34,54,0.35)] hover:border-primary/25 hover:-translate-y-0.5 transition-all duration-300 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={pkg.image}
          alt=""
          loading="lazy"
          width={1200}
          height={900}
          className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transform-none ${expired ? "grayscale" : ""}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden="true" />
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
          {pkg.badge ? (
            <span
              className={`px-2.5 py-1 text-[10px] uppercase tracking-widest rounded-full font-semibold ${
                expired
                  ? "bg-neutral-900/80 text-white"
                  : "bg-gold text-gold-foreground shadow-sm"
              }`}
            >
              {pkg.badge}
            </span>
          ) : <span />}
          <span className="px-2.5 py-1 text-[10px] uppercase tracking-widest rounded-full bg-background/90 backdrop-blur text-foreground/75 font-medium">
            {pkg.category}
          </span>
        </div>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-white/95">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {pkg.city}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-foreground line-clamp-2">
          {pkg.title}
        </h3>
        <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-primary/70" aria-hidden="true" /> {pkg.date}</span>
          <span className="ml-auto text-foreground/60">{pkg.days} days</span>
        </div>
        <div className="mt-auto pt-5 flex items-end justify-between border-t border-border mt-5">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">From</div>
            <div className="font-display text-xl font-semibold text-primary tabular-nums">{formatPKR(pkg.price)}</div>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:text-gold transition">
            View
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
