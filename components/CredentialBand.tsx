const credentials = [
  { k: "California BAR", v: "STAR Smog", sub: "DMV/BAR-assigned" },
  { k: "ASE Certified", v: "Master Tech", sub: "Owner Khang" },
  { k: "Active since", v: "May 2021", sub: "Apex Autosports LLC" },
  { k: "Sacramento", v: "Lic #1100202", sub: "City business license" },
];

export default function CredentialBand() {
  return (
    <section className="relative border-y border-[var(--line)] bg-[var(--bg-2)]">
      <div className="absolute top-0 inset-x-0 h-[3px] diag opacity-40 pointer-events-none" aria-hidden />

      <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--line)]">
        {credentials.map((c, i) => (
          <div key={i} className="px-5 py-7 lg:py-10">
            <p className="font-mono text-[9px] tracking-[0.28em] uppercase text-[var(--muted)]">
              {c.k}
            </p>
            <p className="mt-3 font-display font-black text-2xl lg:text-3xl text-[var(--bone)] uppercase tracking-[0.02em] leading-none">
              {c.v}
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--steel)]">
              {c.sub}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
