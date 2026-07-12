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

    </section>
  );
}
