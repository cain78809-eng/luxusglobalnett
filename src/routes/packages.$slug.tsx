import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { packages, formatPKR, WHATSAPP } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Clock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/packages/$slug")({
  loader: ({ params }) => {
    const pkg = packages.find((p) => p.slug === params.slug);
    if (!pkg) throw notFound();
    return { pkg };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.pkg.title} — Luxus Global` },
          { name: "description", content: loaderData.pkg.summary },
          { property: "og:title", content: loaderData.pkg.title },
          { property: "og:description", content: loaderData.pkg.summary },
          { property: "og:type", content: "product" },
          { property: "og:image", content: loaderData.pkg.image },
        ]
      : [{ title: "Package — Luxus Global" }],
  }),
  component: PackageDetail,
});

function PackageDetail() {
  const { pkg } = Route.useLoaderData();
  const inclusions = ["Return economy flights", "Airport transfers", "Hotel accommodation on twin-sharing", "Daily breakfast", "Guided city tours", "Group leader from Karachi"];
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-6 pt-10 pb-16 grid gap-10 lg:grid-cols-[1.4fr_1fr] items-start">
        <div>
          <Link to="/packages" className="text-sm text-muted-foreground hover:text-primary">← All packages</Link>
          <div className="mt-4 text-xs uppercase tracking-[0.24em] text-gold font-semibold">{pkg.category}</div>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-semibold leading-tight">{pkg.title}</h1>
          <div className="mt-5 rounded-2xl overflow-hidden border border-border">
            <img src={pkg.image} alt={pkg.title} className="w-full aspect-[16/10] object-cover" />
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Departs {pkg.city}</span>
            <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /> {pkg.date}</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> {pkg.days} days</span>
          </div>
          <p className="mt-6 text-foreground/80 leading-relaxed max-w-2xl">{pkg.summary}</p>

          <h2 className="mt-12 font-display text-2xl font-semibold">What's included</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 max-w-2xl">
            {inclusions.map((i) => (
              <li key={i} className="flex gap-2.5 text-sm"><CheckCircle2 className="h-5 w-5 text-gold shrink-0" /> {i}</li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-semibold">Sample itinerary</h2>
          <ol className="mt-4 space-y-4 max-w-2xl">
            {Array.from({ length: Math.min(pkg.days, 5) }).map((_, i) => (
              <li key={i} className="pl-6 relative">
                <span className="absolute left-0 top-1 h-2.5 w-2.5 rounded-full bg-gold" />
                <div className="font-medium">Day {i + 1}</div>
                <p className="text-sm text-muted-foreground">Guided sightseeing, cultural stops and time to explore at your own pace.</p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="lg:sticky lg:top-24 rounded-2xl bg-card border border-border p-6 shadow-sm">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Starting from</div>
          <div className="font-display text-4xl font-semibold text-primary">{formatPKR(pkg.price)}</div>
          <div className="text-xs text-muted-foreground mt-1">per person, twin-sharing</div>
          <div className="mt-6 space-y-2">
            <Button asChild className="w-full h-11 bg-gold text-gold-foreground hover:bg-gold/90">
              <a href={WHATSAPP} target="_blank" rel="noreferrer">Book on WhatsApp</a>
            </Button>
            <Button asChild variant="outline" className="w-full h-11">
              <Link to="/contact">Send inquiry</Link>
            </Button>
          </div>
          <div className="mt-6 pt-6 border-t border-border text-sm text-muted-foreground">
            Prices subject to availability. Terms & conditions apply.
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}
