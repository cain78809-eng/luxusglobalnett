import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">Client Testimonials</div>
          <h2 className="mt-2 font-display text-3xl md:text-5xl font-semibold">Journeys through the eyes of our happy clients.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl bg-card border border-border p-6 flex flex-col">
              <Quote className="h-8 w-8 text-gold" />
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/85 flex-1">"{t.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 pt-4 border-t border-border">
                <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground grid place-items-center font-display font-semibold">{t.initials}</div>
                <div className="min-w-0">
                  <div className="font-medium text-sm truncate">{t.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
