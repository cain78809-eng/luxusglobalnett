import { Link } from "@tanstack/react-router";
import { Sparkles, ShieldCheck, Plane, Globe2 } from "lucide-react";
import hero from "@/assets/hero-1.jpg";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative" aria-label="Introduction">
      <div className="relative min-h-[calc(100svh-6rem)] md:min-h-[86svh] lg:min-h-[92svh] w-full overflow-hidden">
        <img
          src={hero}
          alt=""
          width={1920}
          height={1200}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Layered overlays for legibility on any image */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/65 to-primary/25" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/30 to-transparent" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 h-full min-h-[inherit] flex flex-col justify-center pt-28 pb-16 md:pt-32 md:pb-24 text-primary-foreground">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-gold/40 bg-primary/40 backdrop-blur-sm px-3 py-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-gold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Est. Karachi · Pakistan
          </div>
          <h1 className="mt-5 font-display text-[2.5rem] leading-[1.05] sm:text-5xl md:text-7xl lg:text-[88px] font-semibold max-w-3xl tracking-tight">
            Travel the world,{" "}
            <span className="relative inline-block text-gold">
              today.
              <span
                aria-hidden="true"
                className="absolute left-0 right-1 -bottom-1 h-[6px] rounded-full bg-gold/25"
              />
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base md:text-lg text-primary-foreground/85 leading-relaxed">
            Top travel deals for every budget — visas, hosted tours and Hajj &amp; Umrah, curated by Pakistan&apos;s trusted travel specialists.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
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
          <ul
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-primary-foreground/80"
            aria-label="Company trust indicators"
          >
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
              IATA-recognised
            </li>
            <li className="hidden sm:flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
              70+ destinations
            </li>
            <li className="flex items-center gap-2">
              <Plane className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
              24 h support
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
