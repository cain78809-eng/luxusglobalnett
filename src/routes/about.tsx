import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { Stamp, angleFor } from "@/components/site/Stamp";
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
          <div className="mt-10 grid gap-5 sm:grid-cols-6">
            {whyChooseUs.map((w, i) => {
              const wide = /emergency|24/i.test(w.title);
              const span = wide ? "sm:col-span-6" : "sm:col-span-3 lg:col-span-2";
              const offset = i % 2 === 1 ? "lg:translate-y-3" : "";
              return (
                <div key={w.title} className={`${span} ${offset} rounded-2xl bg-card border border-border p-6 flex ${wide ? "flex-row items-center gap-6" : "flex-col"}`}>
                  <Stamp icon={w.icon} angle={angleFor(w.title, 6)} size={wide ? "lg" : "md"} variant="onLight" />
                  <div className={wide ? "flex-1" : "mt-4"}>
                    <div className="font-display font-semibold">{w.title}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{w.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl md:text-4xl font-semibold">What we do</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-6 lg:grid-cols-12">
            {services.map((s, i) => {
              const spans = [
                "sm:col-span-3 lg:col-span-4",
                "sm:col-span-3 lg:col-span-3",
                "sm:col-span-3 lg:col-span-5",
                "sm:col-span-3 lg:col-span-3",
                "sm:col-span-3 lg:col-span-5",
                "sm:col-span-3 lg:col-span-4",
                "sm:col-span-3 lg:col-span-3",
                "sm:col-span-6 lg:col-span-5",
              ];
              const offset = i % 3 === 1 ? "lg:translate-y-3" : i % 3 === 2 ? "lg:-translate-y-2" : "";
              return (
                <div key={s.title} className={`${spans[i % spans.length]} ${offset} rounded-2xl bg-card border border-border p-6 flex items-start gap-5`}>
                  <Stamp icon={s.icon} angle={angleFor(s.title, 7)} size="md" variant="onLight" />
                  <div className="min-w-0">
                    <div className="font-display font-semibold">{s.title}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

