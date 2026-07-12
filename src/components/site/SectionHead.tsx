import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function SectionHead({
  eyebrow,
  title,
  viewAll,
}: {
  eyebrow: string;
  title: string;
  viewAll?: { to: string; label?: string };
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">{eyebrow}</div>
        <h2 className="mt-2 font-display text-3xl md:text-5xl font-semibold leading-tight tracking-tight max-w-2xl">
          {title}
        </h2>
      </div>
      {viewAll && (
        <Link
          to={viewAll.to}
          className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-primary hover:border-primary/30 hover:text-gold transition sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {viewAll.label ?? "View all"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
