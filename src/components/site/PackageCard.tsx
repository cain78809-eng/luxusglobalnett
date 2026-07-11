import { Link } from "@tanstack/react-router";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import type { Package } from "@/lib/data";
import { formatPKR } from "@/lib/data";

export function PackageCard({ pkg }: { pkg: Package }) {
  const expired = pkg.badge === "Expired";
  return (
    <Link
      to="/packages/$slug"
      params={{ slug: pkg.slug }}
      className="group block rounded-2xl bg-card border border-border shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-16px_rgba(0,60,50,0.12)] overflow-hidden hover:shadow-[0_2px_4px_rgba(0,0,0,0.06),0_16px_40px_-16px_rgba(0,60,50,0.22)] hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={pkg.image}
          alt={pkg.title}
          loading="lazy"
          width={1200}
          height={900}
          className={`h-full w-full object-cover group-hover:scale-105 transition-transform duration-700 ${expired ? "grayscale" : ""}`}
        />
        {pkg.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-widest rounded-full font-semibold ${
              expired
                ? "bg-neutral-800/85 text-white"
                : "bg-gold text-gold-foreground"
            }`}
          >
            {pkg.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] uppercase tracking-widest rounded-full bg-background/85 backdrop-blur text-foreground/70 font-medium">
          {pkg.category}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-foreground line-clamp-2 min-h-[3.5rem]">
          {pkg.title}
        </h3>
        <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-primary/70" /> {pkg.city}</span>
          <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-primary/70" /> {pkg.date}</span>
          <span className="ml-auto text-foreground/60">{pkg.days} days</span>
        </div>
        <div className="mt-4 pt-4 border-t border-border flex items-end justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">From</div>
            <div className="font-display text-xl font-semibold text-primary">{formatPKR(pkg.price)}</div>
          </div>
          <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:text-gold transition">
            View <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
          </span>
        </div>
      </div>
    </Link>
  );
}
