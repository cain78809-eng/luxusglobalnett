import { airlines, type Airline } from "@/lib/data";

function LogoCard({ airline }: { airline: Airline }) {
  return (
    <div className="shrink-0 h-24 w-44 md:h-28 md:w-52 rounded-2xl bg-white shadow-[0_2px_10px_rgba(3,34,54,0.08)] ring-1 ring-primary/5 flex items-center justify-center px-6">
      <img
        src={`https://pics.avs.io/240/80/${airline.iata}@2x.png`}
        alt={`${airline.name} logo`}
        loading="lazy"
        width={140}
        height={44}
        className="max-h-11 md:max-h-12 max-w-[150px] object-contain"
        onError={(e) => {
          const el = e.currentTarget;
          el.style.display = "none";
          const fallback = el.nextElementSibling as HTMLElement | null;
          if (fallback) fallback.style.display = "block";
        }}
      />
      <span
        style={{ display: "none" }}
        className="font-display font-semibold text-primary text-sm text-center"
      >
        {airline.name}
      </span>
    </div>
  );
}

function Row({ items, reverse = false }: { items: Airline[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={`flex gap-6 w-max ${reverse ? "marquee-reverse" : "marquee"}`}>
        {doubled.map((a, i) => (
          <LogoCard key={`${a.domain}-${i}`} airline={a} />
        ))}
      </div>
    </div>
  );
}

export function AirlinesMarquee() {
  const mid = Math.ceil(airlines.length / 2);
  const row1 = airlines.slice(0, mid);
  const row2 = airlines.slice(mid);
  return (
    <section className="py-20 bg-cream border-y border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">
            Our Airline Partners
          </div>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-primary">
            Connecting You With Trusted Global Airlines
          </h2>
        </div>
        <div className="mt-12 space-y-6 marquee-pause">
          <Row items={row1} />
          <Row items={row2} reverse />
        </div>
      </div>
    </section>
  );
}
