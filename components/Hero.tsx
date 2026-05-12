export default function Hero() {
  return (
    <section id="top" className="relative pt-28 lg:pt-36 pb-16 lg:pb-20 px-4 sm:px-8 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" aria-hidden />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--steel)] to-transparent" aria-hidden />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-8 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--bone-2)] rise">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--green)] blink" />
            STATION OPEN
          </span>
          <span className="text-[var(--line)]">·</span>
          <span>STAR ID — APEX AUTOSPORTS LLC</span>
          <span className="text-[var(--line)]">·</span>
          <span>2680 FLORIN RD #107</span>
          <span className="text-[var(--line)]">·</span>
          <span>SACRAMENTO CA 95822</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-8 rise delay-1">
            <h1 className="font-display font-black uppercase leading-[0.78] tracking-[0.005em] text-[14vw] sm:text-[10rem] lg:text-[13rem] xl:text-[15rem]">
              <span className="block text-[var(--bone)]">STAR-</span>
              <span className="block text-[var(--amber)]">CERTIFIED</span>
              <span className="block text-[var(--bone)]">SMOG.</span>
              <span className="block text-[var(--steel)]">ASE MASTER.</span>
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3 rise delay-2">
            <div className="border border-[var(--amber)] p-1">
              <div className="bg-[var(--amber)]/8 p-5 lg:p-6">
                <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--amber)] mb-3">
                  $ / Smog Check
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-black text-7xl lg:text-8xl text-[var(--amber)] leading-none">
                    $40
                  </span>
                </div>
                <p className="mt-2 font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--bone-2)]">
                  STAR-certified. In and out 15 min.
                </p>
              </div>
            </div>

            <div className="border border-[var(--line)] p-1">
              <div className="bg-[var(--surface)] p-5 lg:p-6">
                <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--muted)] mb-3">
                  Reputation
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-black text-6xl lg:text-7xl text-[var(--bone)] leading-none">
                    5.0
                  </span>
                  <span className="font-display text-3xl text-[var(--steel)]">★</span>
                </div>
                <p className="mt-3 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--bone-2)]">
                  41 Yelp · 33 smogcheck.org · 74 total
                </p>
              </div>
            </div>

            <div className="border border-[var(--line)] p-1">
              <div className="bg-[var(--surface)] p-5 grid grid-cols-2 gap-3">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.24em] uppercase text-[var(--muted)]">Owner</p>
                  <p className="mt-1.5 font-display font-bold text-xl text-[var(--bone)]">Khang</p>
                  <p className="font-mono text-[9px] tracking-[0.16em] uppercase text-[var(--steel)] mt-0.5">ASE Master Tech</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] tracking-[0.24em] uppercase text-[var(--muted)]">Founded</p>
                  <p className="mt-1.5 font-display font-bold text-xl text-[var(--bone)]">2021</p>
                  <p className="font-mono text-[9px] tracking-[0.16em] uppercase text-[var(--bone-2)] mt-0.5">Apex Autosports LLC</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-12 max-w-3xl text-[var(--bone-2)] text-base sm:text-lg leading-relaxed rise delay-3">
          Honda, Acura, Lexus, Toyota, Nissan and Infiniti repaired in-shop by an ASE Master technician — and
          a state-of-California-assigned STAR Smog Check station for vehicles directed to STAR-only stations by
          the DMV and BAR. Reviewers consistently call us the cheapest legitimate smog in south Sacramento.
          Friendly. Fast. No upsell.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row gap-3 rise delay-4">
          <a
            href="tel:+19168589690"
            className="group inline-flex items-center gap-3 bg-[var(--amber)] text-[var(--bg)] pl-6 pr-2 py-2 font-display font-black text-base tracking-[0.06em] uppercase active:scale-[0.97] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
          >
            <span>(916) 858-9690</span>
            <span className="flex h-10 w-10 items-center justify-center bg-[var(--bg)] text-[var(--amber)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.35 1.78.68 2.6a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.49-1.27a2 2 0 0 1 2.11-.45c.83.33 1.7.56 2.6.68A2 2 0 0 1 22 16.92Z" /></svg>
            </span>
          </a>
          <a
            href="#smog"
            className="inline-flex items-center gap-3 border border-[var(--steel)] text-[var(--steel)] hover:bg-[var(--steel)] hover:text-[var(--bg)] px-6 py-3.5 font-display font-black text-base tracking-[0.06em] uppercase transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
          >
            <span>What is STAR-Certified?</span>
          </a>
        </div>
      </div>
    </section>
  );
}
