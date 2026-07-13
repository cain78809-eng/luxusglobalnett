import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import { SectionHead } from "@/components/site/SectionHead";
import { PackageCard } from "@/components/site/PackageCard";
import { VisaCard } from "@/components/site/VisaCard";
import { AirlinesMarquee } from "@/components/site/AirlinesMarquee";
import { Testimonials } from "@/components/site/Testimonials";
import { ContactForm } from "@/components/site/ContactForm";
import { Stats } from "@/components/site/Stats";
import { Stamp, angleFor, sizeFor } from "@/components/site/Stamp";
import { FlightPath } from "@/components/site/FlightPath";
import { packages, visas, posts, services, whyChooseUs } from "@/lib/data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Index,
});


function Index() {
  return (
    <SiteLayout>
      <Hero />

      <Stats />



      {/* Flight-path bridge from hero to featured packages */}
      <div className="relative -mt-4 h-14">
        <FlightPath variant="curve" className="absolute inset-0 h-full w-full" />
      </div>

      {/* Featured packages */}
      <section className="py-20">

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
          {/* Why choose us — dividerless numbered list, no card chrome */}
          <div className="relative">
            <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-gold/0 via-gold/40 to-gold/0 hidden sm:block" />
            <ol className="divide-y divide-border/70">
              {whyChooseUs.map((w, i) => {
                const angles = [-5, 3, -2, 4, -3];
                const sizes = [72, 84, 76, 80, 88];
                const n = String(i + 1).padStart(2, "0");
                return (
                  <li
                    key={w.title}
                    className="group grid grid-cols-[auto_1fr] items-start gap-5 py-6 sm:py-7 sm:pl-8"
                  >
                    <div className="relative">
                      <Stamp
                        icon={w.icon}
                        angle={angles[i % angles.length]}
                        px={sizes[i % sizes.length]}
                        variant="onLight"
                      />
                      <span className="absolute -top-1 -left-2 font-display text-[11px] font-semibold tracking-[0.2em] text-gold bg-background px-1.5 py-0.5 rounded-sm border border-gold/40">
                        {n}
                      </span>
                    </div>
                    <div className="min-w-0 pt-2">
                      <div className="font-display text-lg font-semibold leading-snug">{w.title}</div>
                      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed max-w-md">{w.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Services — passport stamp treatment on navy */}
      <section className="relative py-24 bg-primary text-primary-foreground overflow-hidden">
        <FlightPath variant="wave" className="absolute inset-x-0 top-8 h-24 w-full opacity-60" />
        <FlightPath variant="curve" className="absolute inset-x-0 bottom-6 h-24 w-full opacity-40 rotate-180" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">Our Professional Services</div>
            <h2 className="mt-2 font-display text-3xl md:text-5xl font-semibold">Everything you need under one roof.</h2>
          </div>
          {/* Asymmetric stamp bento — genuine variation in span, offset, rotation, size, and icon side */}
          <div className="mt-14 grid gap-5 sm:grid-cols-6 lg:grid-cols-12">
            {services.map((s, i) => {
              const spans = [
                "sm:col-span-6 lg:col-span-7", // featured — wider
                "sm:col-span-3 lg:col-span-5",
                "sm:col-span-3 lg:col-span-4",
                "sm:col-span-3 lg:col-span-4",
                "sm:col-span-6 lg:col-span-4",
                "sm:col-span-3 lg:col-span-5",
                "sm:col-span-3 lg:col-span-4",
                "sm:col-span-6 lg:col-span-8",
              ];
              const offsets = ["", "lg:translate-y-6", "lg:-translate-y-3", "lg:translate-y-2", "lg:-translate-y-5", "lg:translate-y-4", "", "lg:-translate-y-2"];
              const angles = [-5, 3, -2, 4, -3, 2, -4, 5];
              const baseSizes = [96, 72, 80, 76, 84, 74, 82, 78];
              const iconLeft = i % 2 === 0; // alternate on mobile
              const featured = i === 0;
              const px = sizeFor(s.title, baseSizes[i % baseSizes.length], 6);
              return (
                <div
                  key={s.title}
                  className={`${spans[i % spans.length]} ${offsets[i % offsets.length]} group relative rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.03] hover:bg-primary-foreground/[0.06] hover:border-gold/40 transition ${featured ? "p-7 sm:p-8" : "p-6"} flex items-start gap-5 ${iconLeft ? "flex-row" : "flex-row-reverse"}`}
                >
                  <Stamp icon={s.icon} angle={angles[i % angles.length]} px={px} />
                  <div className={`min-w-0 flex-1 ${iconLeft ? "" : "text-right"}`}>
                    {featured && (
                      <div className="text-[10px] uppercase tracking-[0.24em] text-gold font-semibold mb-1.5">Signature service</div>
                    )}
                    <div className={`font-display font-semibold ${featured ? "text-xl md:text-2xl" : "text-lg"}`}>{s.title}</div>
                    <p className={`mt-1 leading-relaxed text-primary-foreground/70 ${featured ? "text-[15px]" : "text-sm"}`}>{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flight-path bridge to marquee */}
      <div className="relative -mt-6 mb-2 h-16">
        <FlightPath variant="arc" className="absolute inset-0 h-full w-full" />
      </div>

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

      <ContactForm />
    </SiteLayout>
  );
}
