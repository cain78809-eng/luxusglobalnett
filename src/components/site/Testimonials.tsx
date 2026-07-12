import { Star, BadgeCheck } from "lucide-react";
import { testimonials } from "@/lib/data";

function GoogleG({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function Testimonials() {
  return (
    <section className="py-24 bg-cream border-y border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-gold font-semibold">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
            Testimonials
          </div>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold leading-tight">
            Words From Those Who
            <br />
            <em className="text-gold not-italic italic font-serif">Traveled With Us</em>
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl bg-card border border-border p-6 flex flex-col shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start gap-3">
                <div className="relative shrink-0">
                  <div className="h-11 w-11 rounded-full bg-primary text-primary-foreground grid place-items-center font-display font-semibold">
                    {t.initials}
                  </div>
                  <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-white grid place-items-center shadow-sm ring-1 ring-border">
                    <GoogleG className="h-3 w-3" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium text-sm truncate">{t.name}</span>
                    <BadgeCheck className="h-4 w-4 text-[#1a73e8] shrink-0" aria-label="Verified" />
                  </div>
                  <div className="text-xs text-muted-foreground truncate">{t.timeAgo ?? t.role}</div>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-0.5" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-3 text-sm leading-relaxed text-foreground/85 flex-1">
                {t.quote}
              </blockquote>
              {/* TODO: Replace with real Google Business review copy, names & photos from client. */}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
