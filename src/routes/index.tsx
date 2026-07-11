import { createFileRoute, Link } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import { SectionHead } from "@/components/site/SectionHead";
import { PackageCard } from "@/components/site/PackageCard";
import { VisaCard } from "@/components/site/VisaCard";
import { AirlinesMarquee } from "@/components/site/AirlinesMarquee";
import { Testimonials } from "@/components/site/Testimonials";
import { Newsletter } from "@/components/site/Newsletter";
import { packages, visas, posts, services, whyChooseUs } from "@/lib/data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Index,
});

function Icon({ name, className }: { name: string; className?: string }) {
  const C = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name] ?? Icons.Sparkles;
  return <C className={className} />;
}

function Index() {
  return (
    <SiteLayout>
      <Hero />

      {/* Featured packages */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow="Featured Packages" title="Handpicked journeys, ready to book." viewAll={{ to: "/packages" }} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {packages.slice(0, 8).map((p) => <PackageCard key={p.slug} pkg={p} />)}
          </div>
        </div>
      </section>

      {/* Visas */}
      <section className="py-24 bg-cream border-y border-border">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead
            eyebrow="Trusted Global Visa Experts"
            title="Professional support for every international journey."
            viewAll={{ to: "/visas" }}
          />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {visas.slice(0, 10).map((v) => <VisaCard key={v.slug} visa={v} />)}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 grid gap-14 lg:grid-cols-2 items-start">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">About Luxus Global</div>
            <h2 className="mt-2 font-display text-3xl md:text-5xl font-semibold leading-tight">A full-service travel company, headquartered in Karachi.</h2>
            <p className="mt-5 text-foreground/75 leading-relaxed">
              From Gulf and Schengen visas to Hajj & Umrah, domestic and international flights, worldwide hotel reservations and curated group tours — Luxus Global is a single trusted partner for every step of the journey.
            </p>
            <p className="mt-4 text-foreground/75 leading-relaxed">
              Beyond bookings, we arrange chauffeur & limousine service, boardroom logistics and custom itineraries for families, corporates and pilgrims. Global partner networks let us deliver seamless service wherever you land.
            </p>
            <Button asChild className="mt-8">
              <Link to="/about">More about us</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {whyChooseUs.map((w) => (
              <div key={w.title} className="rounded-2xl bg-card border border-border p-5">
                <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary grid place-items-center">
                  <Icon name={w.icon} className="h-5 w-5" />
                </div>
                <div className="mt-4 font-display font-semibold">{w.title}</div>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">Our Professional Services</div>
            <h2 className="mt-2 font-display text-3xl md:text-5xl font-semibold">Everything you need under one roof.</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.03] p-6 hover:bg-primary-foreground/[0.06] hover:border-gold/40 transition">
                <div className="h-11 w-11 rounded-xl bg-gold/20 text-gold grid place-items-center">
                  <Icon name={s.icon} className="h-5 w-5" />
                </div>
                <div className="mt-5 font-display font-semibold text-lg">{s.title}</div>
                <p className="mt-1 text-sm text-primary-foreground/70 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AirlinesMarquee />

      {/* Blogs */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow="Journal" title="Latest articles & travel updates." viewAll={{ to: "/blogs" }} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <Link key={p.slug} to="/blogs/$slug" params={{ slug: p.slug }} className="group rounded-2xl bg-card border border-border overflow-hidden hover:shadow-md transition">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background/85 backdrop-blur text-[10px] uppercase tracking-widest font-medium">{p.date}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold group-hover:text-primary transition">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                  <div className="mt-4 text-xs text-muted-foreground">By {p.author}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Payment */}
      <section className="py-24 bg-cream border-y border-border">
        <div className="mx-auto max-w-5xl px-6">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">Official Bank Account</div>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold">Secure payment details for hassle-free transactions.</h2>
          </div>
          <div className="mt-10 rounded-2xl bg-card border border-border p-8 grid gap-8 md:grid-cols-[1fr_2fr] items-center">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-primary text-primary-foreground grid place-items-center font-display text-2xl font-semibold">UBL</div>
              <div>
                <div className="font-display font-semibold text-lg">United Bank Limited</div>
                <div className="text-xs text-muted-foreground">Preferred Bank</div>
              </div>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2 text-sm">
              <div><dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Account Title</dt><dd className="mt-1 font-medium">Luxus Global Travel & Tours (Pvt) Ltd</dd></div>
              <div><dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Account Number</dt><dd className="mt-1 font-medium tabular-nums">0123-4567-89012-3</dd></div>
              <div><dt className="text-[10px] uppercase tracking-widest text-muted-foreground">IBAN</dt><dd className="mt-1 font-medium tabular-nums">PK00 UNIL 0123 4567 8901 23</dd></div>
              <div><dt className="text-[10px] uppercase tracking-widest text-muted-foreground">Branch</dt><dd className="mt-1 font-medium">Karachi Main Branch</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <Newsletter />
    </SiteLayout>
  );
}
