import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { posts } from "@/lib/data";

export const Route = createFileRoute("/blogs/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — Luxus Global` },
          { name: "description", content: loaderData.post.excerpt },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:type", content: "article" },
          { property: "og:image", content: loaderData.post.image },
        ]
      : [{ title: "Article — Luxus Global" }],
  }),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-6 py-16">
        <Link to="/blogs" className="text-sm text-muted-foreground hover:text-primary">← All articles</Link>
        <div className="mt-6 text-xs uppercase tracking-[0.24em] text-gold font-semibold">{post.date} · {post.author}</div>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold leading-tight">{post.title}</h1>
        <div className="mt-8 rounded-2xl overflow-hidden border border-border">
          <img src={post.image} alt={post.title} className="w-full aspect-[16/9] object-cover" />
        </div>
        <div className="mt-10 prose prose-neutral max-w-none text-foreground/85 leading-relaxed space-y-5">
          <p className="text-lg">{post.excerpt}</p>
          <p>At Luxus Global, we've spent years refining how we plan and deliver journeys for travellers from Karachi and beyond. This article shares a few of the details we think through when putting together an itinerary — from timing and logistics to the small touches that make a trip memorable.</p>
          <p>Whether you're planning your first Umrah, a family holiday or a corporate offsite, our team is on hand to walk you through options, pricing and paperwork. Reach out any time on WhatsApp or through the inquiry form.</p>
        </div>
      </article>
    </SiteLayout>
  );
}
