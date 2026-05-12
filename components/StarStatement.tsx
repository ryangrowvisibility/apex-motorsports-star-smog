export default function StarStatement() {
  return (
    <section id="smog" className="relative py-24 lg:py-32 px-4 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[var(--amber)] mb-4">
            01 · The STAR designation
          </p>
          <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.84] tracking-[0.005em] text-[var(--bone)]">
            STAR-only is not a marketing badge.
          </h2>
          <p className="mt-6 text-[var(--bone-2)] text-base leading-relaxed">
            California&apos;s Bureau of Automotive Repair runs a STAR program that only certifies smog stations
            with a clean track record on the state&apos;s smog inspection database. The DMV directs ~2 in 10
            vehicles to STAR-only stations because their emissions history requires a higher-scrutiny shop.
            Apex was assigned a STAR ID, and we have held it since opening in May 2021.
          </p>
          <p className="mt-4 text-[var(--bone-2)] text-base leading-relaxed">
            Plain English: if your DMV renewal notice says &ldquo;test at a STAR station,&rdquo; we are one. If
            it doesn&apos;t, we are still one — and you still get the same $40 inspection and the same Master
            technician.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="border border-[var(--line)] p-1 hover:border-[var(--steel)] transition-colors duration-200">
            <div className="bg-[var(--surface)] p-6 lg:p-7 flex gap-6 items-start">
              <span className="font-display font-black text-5xl text-[var(--steel)] leading-none">A</span>
              <div>
                <h3 className="font-display font-bold text-xl text-[var(--bone)] uppercase tracking-[0.04em]">
                  We catch what the previous shop missed
                </h3>
                <p className="mt-2 text-[var(--bone-2)] text-[15px] leading-relaxed">
                  STAR stations get the cars with marginal emissions history. Our diagnostic process — full
                  OBD-II readiness, evaporative-system test, visual underhood inspection — is built to find the
                  real cause, not pass-by-luck.
                </p>
              </div>
            </div>
          </div>

          <div className="border border-[var(--line)] p-1 hover:border-[var(--steel)] transition-colors duration-200">
            <div className="bg-[var(--surface)] p-6 lg:p-7 flex gap-6 items-start">
              <span className="font-display font-black text-5xl text-[var(--steel)] leading-none">B</span>
              <div>
                <h3 className="font-display font-bold text-xl text-[var(--bone)] uppercase tracking-[0.04em]">
                  We are also the repair shop
                </h3>
                <p className="mt-2 text-[var(--bone-2)] text-[15px] leading-relaxed">
                  Most STAR stations only inspect — fail it and you drive elsewhere for repair, then back for
                  re-inspection. Khang is an ASE Master technician; we fix it here. Catalyst, O₂ sensors, EVAP,
                  readiness drive cycles.
                </p>
              </div>
            </div>
          </div>

          <div className="border border-[var(--line)] p-1 hover:border-[var(--steel)] transition-colors duration-200">
            <div className="bg-[var(--surface)] p-6 lg:p-7 flex gap-6 items-start">
              <span className="font-display font-black text-5xl text-[var(--steel)] leading-none">C</span>
              <div>
                <h3 className="font-display font-bold text-xl text-[var(--bone)] uppercase tracking-[0.04em]">
                  No upsell. Yelp customers say this verbatim.
                </h3>
                <p className="mt-2 text-[var(--bone-2)] text-[15px] leading-relaxed">
                  Customer reviews repeat three phrases: &ldquo;Cheapest STAR-certified option,&rdquo;
                  &ldquo;No surprise add-ons,&rdquo; &ldquo;Khang explained everything.&rdquo; The price you
                  see is what you pay.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
