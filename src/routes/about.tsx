import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import * as Icons from "lucide-react";
import { whyChooseUs, services } from "@/lib/data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Luxus Global Travel & Tours" },
      { name: "description", content: "A Karachi-based full-service travel company offering visas, flights, hotels, tours and Hajj & Umrah with 24-hour support." },
      { property: "og:title", content: "About — Luxus Global" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function Icon({ name, className }: { name: string; className?: string }) {
  const C = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name] ?? Icons.Sparkles;
  return <C className={className} />;
}

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="About Us" title="A single trusted partner for every journey." subtitle="Luxus Global Travel & Tours (Pvt) Ltd is a Karachi-based, full-service travel company built on relationships, reliability and deep tourism expertise." />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6 space-y-6 text-foreground/80 leading-relaxed">
          <p>Our services span the full travel spectrum — Gulf, Asian, European, UK, USA and Canadian visas; domestic and international flight bookings; worldwide hotel reservations; group and custom tour packages; and complete Hajj & Umrah arrangements.</p>
          <p>We also offer chauffeur & limousine service, boardroom & venue logistics and bespoke itineraries for corporates, families and pilgrims. Wherever you're headed, our global partner network keeps things seamless on the ground.</p>
        </div>
      </section>

      <section className="py-16 bg-cream border-y border-border">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Why choose Luxus Global</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {whyChooseUs.map((w) => (
              <div key={w.title} className="rounded-2xl bg-card border border-border p-6">
                <Icon name={w.icon} className="h-6 w-6 text-gold" />
                <div className="mt-4 font-display font-semibold">{w.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl md:text-4xl font-semibold">What we do</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl bg-card border border-border p-6">
                <Icon name={s.icon} className="h-6 w-6 text-primary" />
                <div className="mt-4 font-display font-semibold">{s.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
