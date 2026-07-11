import { Button } from "@/components/ui/button";

export function Newsletter() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-3xl bg-primary text-primary-foreground p-8 md:p-14 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] items-end">
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">Newsletter</div>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold">Stay informed with our latest deals.</h2>
              <p className="mt-3 text-primary-foreground/75 max-w-md">Umrah dates, new destinations and members-only pricing — straight to your inbox.</p>
            </div>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="flex-1 h-12 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 px-4 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-gold"
              />
              <Button type="submit" className="h-12 bg-gold text-gold-foreground hover:bg-gold/90">Subscribe</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
