const areas = [
  "Sacramento",
  "South Sacramento",
  "Florin",
  "Parkway",
  "Meadowview",
  "Pocket",
  "Elk Grove",
  "Land Park",
];

export default function ServiceArea() {
  return (
    <section className="relative py-20 lg:py-28 px-4 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[var(--amber)] mb-4">
            05 · Coverage
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.86] tracking-[0.005em] text-[var(--bone)]">
            Eight south Sacramento neighborhoods.
          </h2>
          <p className="mt-5 text-[var(--bone-2)] leading-relaxed">
            We do not advertise outside the south side. Customers find us by word of mouth and by the DMV
            assigning their car to a STAR-only inspection. Both still work.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {areas.map((area, i) => (
            <div key={area} className="border border-[var(--line)] p-1 hover:border-[var(--steel)] transition-colors duration-200">
              <div className="bg-[var(--surface)] px-4 py-5 flex items-baseline justify-between">
                <span className="font-display font-bold text-base text-[var(--bone)] uppercase tracking-[0.04em]">
                  {area}
                </span>
                <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--muted)] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
