import { Link } from "@tanstack/react-router";
import { Search, Sparkles, ShieldCheck } from "lucide-react";
import hero from "@/assets/hero-1.jpg";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative" aria-label="Introduction">
      <div className="relative h-[80svh] min-h-[560px] w-full overflow-hidden">
        <img
          src={hero}
          alt=""
          width={1920}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Layered overlays for legibility on any image */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-primary/20" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/30 to-transparent" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 h-full flex flex-col justify-center text-primary-foreground">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-gold/40 bg-primary/40 backdrop-blur-sm px-3 py-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Est. Karachi · Pakistan
          </div>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl md:text-7xl lg:text-[88px] font-semibold leading-[1.05] max-w-3xl">
            Travel the world, <em className="text-gold not-italic">today.</em>
          </h1>
          <p className="mt-5 max-w-xl text-base md:text-lg text-primary-foreground/85 leading-relaxed">
            Top travel deals for every budget — visas, hosted tours and Hajj &amp; Umrah, curated by Pakistan's trusted travel specialists.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-gold text-gold-foreground hover:bg-gold/90 h-12 px-6 shadow-lg shadow-gold/20 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              <Link to="/packages">Explore packages</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-6 border-primary-foreground/50 bg-primary/30 backdrop-blur-sm text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Link to="/hajj-umrah">Umrah 2026</Link>
            </Button>
          </div>
          <div className="mt-8 hidden sm:flex items-center gap-2 text-xs text-primary-foreground/75">
            <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>IATA-recognised · 24 h support · Trusted since day one</span>
          </div>
        </div>
      </div>

      {/* Search widget — overlaps hero on md+, stacks cleanly on mobile */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <form
          role="search"
          aria-label="Find your next journey"
          className="relative -mt-10 md:-mt-16 z-10 rounded-2xl bg-card border border-border shadow-xl p-4 md:p-5 grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1.4fr_auto] gap-3 items-end"
          onSubmit={(e) => e.preventDefault()}
        >
          <Field id="hero-cat" label="Category">
            <select id="hero-cat" name="category" className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <option>Any</option>
              <option>Visa</option>
              <option>Package</option>
              <option>Hajj</option>
              <option>Umrah</option>
              <option>Tour</option>
            </select>
          </Field>
          <Field id="hero-dur" label="Duration (days)">
            <div className="flex gap-2">
              <input id="hero-dur" name="duration-min" type="number" min="1" inputMode="numeric" placeholder="Min" aria-label="Minimum days" className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
              <input name="duration-max" type="number" min="1" inputMode="numeric" placeholder="Max" aria-label="Maximum days" className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
            </div>
          </Field>
          <Field id="hero-price" label="Price range (PKR)">
            <div className="flex gap-2">
              <input id="hero-price" name="price-min" type="number" min="0" inputMode="numeric" placeholder="1,250,000" aria-label="Minimum price in PKR" className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
              <input name="price-max" type="number" min="0" inputMode="numeric" placeholder="5,750,000" aria-label="Maximum price in PKR" className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
            </div>
          </Field>
          <Button type="submit" className="h-11 bg-primary text-primary-foreground hover:bg-primary/90 gap-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
            <Search className="h-4 w-4" aria-hidden="true" /> Search
          </Button>
        </form>
      </div>
    </section>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="block">
      <label htmlFor={id} className="block text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5 font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}
