import { airlines } from "@/lib/data";

export function AirlinesMarquee() {
  const items = [...airlines, ...airlines];
  return (
    <section className="py-16 border-y border-border bg-cream">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">Trusted Partners</div>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold">Connecting you with the world's leading airlines</h2>
        </div>
        <div className="mt-10 overflow-hidden relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-12 marquee whitespace-nowrap">
            {items.map((name, i) => (
              <div key={i} className="shrink-0 flex items-center gap-3 px-4 py-3 opacity-60 hover:opacity-100 transition">
                <div className="h-8 w-8 rounded-full bg-primary/10 grid place-items-center text-primary font-display font-bold">
                  {name[0]}
                </div>
                <span className="font-display text-xl font-semibold text-foreground/70 tracking-tight">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
