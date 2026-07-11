import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { WHATSAPP } from "@/lib/data";
import { PartyPopper, Presentation, Users, Heart } from "lucide-react";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events & Venues — Luxus Global" },
      { name: "description", content: "Weddings, conferences and destination events managed end-to-end by Luxus Global Travel & Tours." },
      { property: "og:url", content: "/events" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
  component: EventsPage,
});

const kinds = [
  { icon: Heart, title: "Weddings", desc: "Local and destination weddings — venues, logistics and travel for every guest." },
  { icon: Presentation, title: "Corporate Conferences", desc: "Boardrooms, offsites and end-to-end delegate travel." },
  { icon: Users, title: "Group Retreats", desc: "Custom retreats for teams, communities and families." },
  { icon: PartyPopper, title: "Private Celebrations", desc: "Milestone birthdays, anniversaries and reunions — abroad or at home." },
];

function EventsPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Events" title="Weddings, boardrooms & destination events." subtitle="Bespoke venues, travel logistics and hospitality delivered under a single point of contact." />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {kinds.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl bg-card border border-border p-6">
                <div className="h-11 w-11 rounded-xl bg-gold/15 text-gold grid place-items-center"><Icon className="h-5 w-5" /></div>
                <div className="mt-4 font-display font-semibold">{title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-primary text-primary-foreground p-10 flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="font-display text-2xl font-semibold">Planning something special?</div>
              <p className="text-sm text-primary-foreground/70 mt-1">Tell us what you have in mind — we'll come back with a tailored proposal.</p>
            </div>
            <Button asChild className="bg-gold text-gold-foreground hover:bg-gold/90 h-11 px-6">
              <a href={WHATSAPP} target="_blank" rel="noreferrer">Start a conversation</a>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
