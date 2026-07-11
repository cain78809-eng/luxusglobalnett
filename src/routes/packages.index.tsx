import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { PackageCard } from "@/components/site/PackageCard";
import { packages } from "@/lib/data";
import { useState } from "react";

export const Route = createFileRoute("/packages/")({
  head: () => ({
    meta: [
      { title: "Tour Packages — Luxus Global Travel & Tours" },
      { name: "description", content: "Group and custom tour packages from Karachi — Malaysia, Thailand, Sri Lanka, Dubai, Baku, Umrah and more." },
      { property: "og:title", content: "Tour Packages — Luxus Global" },
      { property: "og:url", content: "/packages" },
    ],
    links: [{ rel: "canonical", href: "/packages" }],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  const [cat, setCat] = useState<string>("All");
  const cats = ["All", ...Array.from(new Set(packages.map((p) => p.category)))];
  const filtered = cat === "All" ? packages : packages.filter((p) => p.category === cat);
  return (
    <SiteLayout>
      <PageHeader eyebrow="Packages" title="Curated tour packages for every budget." subtitle="Hosted group departures and fully customisable itineraries — filter by category, duration and departure city." />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-2 mb-10">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-sm border transition ${
                  cat === c ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-primary/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => <PackageCard key={p.slug} pkg={p} />)}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
