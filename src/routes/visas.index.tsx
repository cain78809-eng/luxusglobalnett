import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { VisaCard } from "@/components/site/VisaCard";
import { visas } from "@/lib/data";

export const Route = createFileRoute("/visas/")({
  head: () => ({
    meta: [
      { title: "Visa Services — Luxus Global Travel & Tours" },
      { name: "description", content: "End-to-end visa services from Karachi: Dubai, UK, USA, Canada, Schengen, Australia, China, Japan, Malaysia, Azerbaijan and more." },
      { property: "og:title", content: "Visa Services — Luxus Global" },
      { property: "og:url", content: "/visas" },
    ],
    links: [{ rel: "canonical", href: "/visas" }],
  }),
  component: VisasPage,
});

function VisasPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Visa Services" title="Trusted global visa experts." subtitle="Documentation, appointments and application support for every major destination — handled by specialists." />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {visas.map((v) => <VisaCard key={v.slug} visa={v} />)}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
