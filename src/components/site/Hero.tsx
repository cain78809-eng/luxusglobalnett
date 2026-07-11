import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import hero from "@/assets/hero-1.jpg";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[78vh] min-h-[560px] w-full overflow-hidden">
        <img
          src={hero}
          alt="Kaaba at golden hour"
          width={1920}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/85" />
        <div className="relative mx-auto max-w-7xl px-6 h-full flex flex-col justify-center text-primary-foreground">
          <div className="text-xs md:text-sm uppercase tracking-[0.28em] text-gold">Est. Karachi · Pakistan</div>
          <h1 className="mt-4 font-display text-5xl md:text-7xl lg:text-[88px] font-semibold leading-[1.02] max-w-3xl">
            Travel the world, <em className="text-gold not-italic">today.</em>
          </h1>
          <p className="mt-5 max-w-xl text-base md:text-lg text-primary-foreground/85">
            Top travel deals for every budget — visas, hosted tours and Hajj & Umrah, curated by Pakistan's trusted travel specialists.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90 h-12 px-6">
              <Link to="/packages">Explore packages</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-6 border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/hajj-umrah">Umrah 2026</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Search widget overlapping */}
      <div className="mx-auto max-w-6xl px-6">
        <form
          className="relative -mt-14 md:-mt-16 z-10 rounded-2xl bg-card border border-border shadow-xl p-4 md:p-5 grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1.4fr_auto] gap-3 items-end"
          onSubmit={(e) => e.preventDefault()}
        >
          <Field label="Category">
            <select className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm">
              <option>Any</option>
              <option>Visa</option>
              <option>Package</option>
              <option>Hajj</option>
              <option>Umrah</option>
              <option>Tour</option>
            </select>
          </Field>
          <Field label="Duration (days)">
            <div className="flex gap-2">
              <input type="number" placeholder="Min" className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm" />
              <input type="number" placeholder="Max" className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm" />
            </div>
          </Field>
          <Field label="Price range (PKR)">
            <div className="flex gap-2">
              <input type="number" placeholder="1,250,000" className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm" />
              <input type="number" placeholder="5,750,000" className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm" />
            </div>
          </Field>
          <Button type="submit" className="h-11 bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
            <Search className="h-4 w-4" /> Search
          </Button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5 font-medium">{label}</div>
      {children}
    </label>
  );
}
