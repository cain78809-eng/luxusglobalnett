// TODO: Replace [X] placeholders with real figures once client confirms.
const stats = [
  { value: "[X]+", label: "Years of Experience" },
  { value: "[X]+", label: "Happy Travelers" },
  { value: "[X]+", label: "Countries Covered" },
  { value: "24/7", label: "Local & Emergency Assistance" },
];

export function Stats() {
  return (
    <section aria-label="Company statistics" className="bg-cream border-y border-border">
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-16">
        <ul className="grid grid-cols-2 gap-y-10 gap-x-6 md:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gold tabular-nums leading-none">
                {s.value}
              </div>
              <div className="mt-3 text-xs md:text-sm uppercase tracking-[0.18em] text-primary/80 font-medium">
                {s.label}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
