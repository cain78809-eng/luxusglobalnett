import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { PackageCard } from "@/components/site/PackageCard";
import { packages, WHATSAPP } from "@/lib/data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/hajj-umrah")({
  head: () => ({
    meta: [
      { title: "Hajj & Umrah Packages — Luxus Global" },
      { name: "description", content: "Economy, Standard and VIP Hajj & Umrah packages from Karachi with haram-view stays, hosted transport and group leaders." },
      { property: "og:title", content: "Hajj & Umrah — Luxus Global" },
      { property: "og:url", content: "/hajj-umrah" },
    ],
    links: [{ rel: "canonical", href: "/hajj-umrah" }],
  }),
  component: HajjUmrahPage,
});

function HajjUmrahPage() {
  const list = packages.filter((p) => p.category === "Umrah" || p.category === "Ramzan" || p.category === "Hajj");
  const tiers = [
    { name: "Economy", price: 253000, features: ["3-star hotels", "Shared transport", "14 or 21 days"] },
    { name: "Standard", price: 279500, features: ["4-star haram-view hotels", "Group leader", "21 or 22 days"] },
    { name: "VIP", price: 425000, features: ["5-star premium stays", "Private transport", "Custom durations"] },
  ];
  return (
    <SiteLayout>
      <PageHeader eyebrow="Hajj & Umrah" title="Sacred journeys, thoughtfully arranged." subtitle="Economy to VIP packages with haram-view accommodation, hosted transport and a Karachi-based group leader on every departure." />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Choose your tier</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {tiers.map((t, i) => (
              <div key={t.name} className={`rounded-2xl border p-8 ${i === 1 ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}>
                <div className={`text-xs uppercase tracking-[0.24em] font-semibold ${i === 1 ? "text-gold" : "text-primary"}`}>{t.name}</div>
                <div className={`mt-3 font-display text-4xl font-semibold ${i === 1 ? "" : "text-primary"}`}>Rs {t.price.toLocaleString("en-PK")}</div>
                <div className={`text-xs mt-1 ${i === 1 ? "text-primary-foreground/70" : "text-muted-foreground"}`}>starting from, per person</div>
                <ul className="mt-6 space-y-2 text-sm">
                  {t.features.map((f) => <li key={f}>· {f}</li>)}
                </ul>
                <Button asChild className={`mt-8 w-full ${i === 1 ? "bg-gold text-gold-foreground hover:bg-gold/90" : ""}`} variant={i === 1 ? "default" : "outline"}>
                  <a href={WHATSAPP} target="_blank" rel="noreferrer">Inquire now</a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream border-y border-border">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Upcoming departures</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <PackageCard key={p.slug} pkg={p} />)}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
