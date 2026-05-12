export default function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-36 px-4 sm:px-8 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" aria-hidden />

      <div className="relative mx-auto max-w-7xl">
        <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[var(--amber)] mb-6">
          07 · Pick up the phone
        </p>

        <h2 className="font-display font-black text-[14vw] sm:text-9xl lg:text-[11rem] xl:text-[13rem] uppercase leading-[0.78] tracking-[0.005em] text-[var(--bone)]">
          Call <span className="text-[var(--amber)]">Khang.</span>
        </h2>

        <a
          href="tel:+19168589690"
          className="mt-8 inline-block font-display font-black text-5xl lg:text-7xl tracking-[0.005em] uppercase text-[var(--steel)] hover:text-[var(--amber)] transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
        >
          (916) 858-9690
        </a>

        <div className="mt-14 grid lg:grid-cols-3 gap-3">
          <div className="border border-[var(--line)] p-1">
            <div className="bg-[var(--surface)] p-6">
              <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--muted)]">
                Drop in
              </p>
              <p className="mt-4 font-display font-bold text-xl text-[var(--bone)] uppercase tracking-[0.02em] leading-tight">
                2680 Florin Rd<br />
                Suite #107
              </p>
              <p className="mt-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--bone-2)]">
                Sacramento, CA 95822
              </p>
              <a
                href="https://maps.google.com/?q=2680+Florin+Rd+Sacramento+CA+95822"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--steel)] hover:text-[var(--amber)] transition-colors duration-200"
              >
                Get directions →
              </a>
            </div>
          </div>

          <div className="border border-[var(--line)] p-1">
            <div className="bg-[var(--surface)] p-6">
              <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--muted)]">
                Talk on Yelp
              </p>
              <p className="mt-4 font-display font-bold text-xl text-[var(--bone)] uppercase tracking-[0.02em] leading-tight">
                Quote in minutes
              </p>
              <p className="mt-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--bone-2)]">
                Reviewers note we reply fast — message us and a price comes back the same day.
              </p>
              <a
                href="https://www.yelp.com/biz/apex-motorsports-smog-station-sacramento-3"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--steel)] hover:text-[var(--amber)] transition-colors duration-200"
              >
                Apex on Yelp →
              </a>
            </div>
          </div>

          <div className="border border-[var(--line)] p-1">
            <div className="bg-[var(--surface)] p-6">
              <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--muted)]">
                Follow the shop
              </p>
              <p className="mt-4 font-display font-bold text-xl text-[var(--bone)] uppercase tracking-[0.02em] leading-tight">
                Instagram
              </p>
              <p className="mt-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--bone-2)]">
                @apexmotorsports916 — install photos, alignment specs, the occasional Khang-on-wrench shot.
              </p>
              <a
                href="https://www.instagram.com/apexmotorsports916/"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--steel)] hover:text-[var(--amber)] transition-colors duration-200"
              >
                @apexmotorsports916 →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-3 border border-[var(--line)] p-1">
          <div className="overflow-hidden h-72 lg:h-96">
            <iframe
              src="https://www.google.com/maps?q=2680+Florin+Rd,+Sacramento,+CA+95822&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full h-full grayscale invert contrast-[0.85]"
              title="Apex Motorsports — 2680 Florin Rd #107, Sacramento"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
