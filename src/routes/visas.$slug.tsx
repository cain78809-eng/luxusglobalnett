import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { visas, formatPKR, WHATSAPP } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/visas/$slug")({
  loader: ({ params }) => {
    const visa = visas.find((v) => v.slug === params.slug);
    if (!visa) throw notFound();
    return { visa };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.visa.country} ${loaderData.visa.type} — Luxus Global` },
          { name: "description", content: `${loaderData.visa.country} ${loaderData.visa.type}: processing in ${loaderData.visa.processing}, starting from ${formatPKR(loaderData.visa.startingPrice)}.` },
        ]
      : [{ title: "Visa — Luxus Global" }],
  }),
  component: VisaDetail,
});

function VisaDetail() {
  const { visa } = Route.useLoaderData();
  const docs = ["Valid passport (min. 6 months)", "Recent passport photos", "Bank statement (last 6 months)", "Employment/NOC letter", "Travel itinerary", "Hotel bookings"];
  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-6 py-14">
        <Link to="/visas" className="text-sm text-muted-foreground hover:text-primary">← All visas</Link>
        <div className="mt-6 flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-secondary grid place-items-center text-4xl">{visa.flag}</div>
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">{visa.type}</div>
            <h1 className="font-display text-4xl md:text-5xl font-semibold">{visa.country} Visa</h1>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Stat label="Processing Time" value={visa.processing} />
          <Stat label="Starting From" value={formatPKR(visa.startingPrice)} />
          <Stat label="Visa Type" value={visa.type} />
        </div>

        <h2 className="mt-14 font-display text-2xl font-semibold">Required documents</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {docs.map((d) => <li key={d} className="flex gap-2.5 text-sm"><CheckCircle2 className="h-5 w-5 text-gold shrink-0" /> {d}</li>)}
        </ul>

        <div className="mt-12 rounded-2xl bg-primary text-primary-foreground p-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-display text-xl font-semibold">Ready to apply?</div>
            <p className="text-sm text-primary-foreground/70">Our visa team will walk you through documentation and appointment booking.</p>
          </div>
          <div className="flex gap-2">
            <Button asChild className="bg-gold text-gold-foreground hover:bg-gold/90"><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a></Button>
            <Button asChild variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground hover:text-primary"><Link to="/contact">Send inquiry</Link></Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-card border border-border p-5">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-xl font-semibold">{value}</div>
    </div>
  );
}
