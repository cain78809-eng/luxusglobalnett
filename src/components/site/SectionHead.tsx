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
    <div className="flex items-end justify-between gap-6 mb-10">
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">{eyebrow}</div>
        <h2 className="mt-2 font-display text-3xl md:text-5xl font-semibold leading-tight max-w-2xl">{title}</h2>
      </div>
      {viewAll && (
        <Link to={viewAll.to} className="shrink-0 hidden md:inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-gold transition">
          {viewAll.label ?? "View all"} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
