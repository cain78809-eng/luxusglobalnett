import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { posts } from "@/lib/data";

export const Route = createFileRoute("/blogs/")({
  head: () => ({
    meta: [
      { title: "Travel Journal — Luxus Global" },
      { name: "description", content: "Articles, guides and travel updates from Luxus Global Travel & Tours." },
      { property: "og:url", content: "/blogs" },
    ],
    links: [{ rel: "canonical", href: "/blogs" }],
  }),
  component: BlogsPage,
});

function BlogsPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Journal" title="Travel stories, guides & updates." />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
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
      </section>
    </SiteLayout>
  );
}
