import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin } from "lucide-react";

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: [
      { title: "Career — Luxus Global Travel & Tours" },
      { name: "description", content: "Join Luxus Global — open positions in travel consulting, visa documentation and operations." },
      { property: "og:url", content: "/career" },
    ],
    links: [{ rel: "canonical", href: "/career" }],
  }),
  component: CareerPage,
});

const openings = [
  { title: "Senior Travel Consultant", type: "Full-time", location: "Karachi (On-site)" },
  { title: "Visa Documentation Officer", type: "Full-time", location: "Karachi (On-site)" },
  { title: "Umrah Operations Coordinator", type: "Full-time", location: "Karachi (On-site)" },
  { title: "Digital Marketing Executive", type: "Full-time", location: "Karachi (Hybrid)" },
];

function CareerPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Careers" title="Build the future of Pakistani travel with us." subtitle="We're always looking for people who care about detail, hospitality and getting things right the first time." />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6 grid gap-4">
          {openings.map((o) => (
            <div key={o.title} className="rounded-2xl bg-card border border-border p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary grid place-items-center"><Briefcase className="h-5 w-5" /></div>
                <div>
                  <div className="font-display text-lg font-semibold">{o.title}</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-3 mt-0.5">
                    <span>{o.type}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {o.location}</span>
                  </div>
                </div>
              </div>
              <Button className="bg-gold text-gold-foreground hover:bg-gold/90">Apply now</Button>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-3xl px-6 mt-16">
          <div className="rounded-2xl bg-cream border border-border p-8">
            <h2 className="font-display text-2xl font-semibold">Apply with your CV</h2>
            <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="Full name" className="h-11 rounded-lg border border-input bg-background px-3 text-sm" />
              <input placeholder="Email" type="email" className="h-11 rounded-lg border border-input bg-background px-3 text-sm" />
              <input placeholder="Phone" className="h-11 rounded-lg border border-input bg-background px-3 text-sm" />
              <input placeholder="Position of interest" className="h-11 rounded-lg border border-input bg-background px-3 text-sm" />
              <textarea placeholder="Cover note (optional)" rows={4} className="sm:col-span-2 rounded-lg border border-input bg-background px-3 py-2 text-sm" />
              <input type="file" className="sm:col-span-2 text-sm" />
              <Button className="sm:col-span-2 h-11 bg-primary">Submit application</Button>
            </form>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
