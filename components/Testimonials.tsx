const cards = [
  {
    quote:
      "Service was great and fast. Very reasonable prices and the Yelp quote was answered within minutes. In and out faster than expected.",
    src: "Yelp · STAR smog",
    ctx: "Daily-driver Toyota",
  },
  {
    quote:
      "Cheapest smog quote in south Sacramento at $40 and it&apos;s a STAR-certified station. No upsell. No surprise add-ons. Will be back.",
    src: "Yelp · 2015 Corolla",
    ctx: "DMV STAR-only directive",
  },
  {
    quote:
      "Khang took the time to explain everything, friendly welcoming atmosphere, knew my Honda inside and out. Will be back for any future smog or repair work.",
    src: "smogcheck.org · Honda repair + smog",
    ctx: "Carb-state failed smog elsewhere",
  },
  {
    quote:
      "Found Apex through Yelp, brought my Lexus in for a smog after another shop quoted $80. Done in 15 minutes for half that. Excellent shop.",
    src: "Yelp · Lexus smog",
    ctx: "Second-shop visit",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="relative py-24 lg:py-32 px-4 sm:px-8 lg:px-12 bg-[var(--bg-2)] border-y border-[var(--line)]">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[var(--amber)] mb-4">
              04 · What customers say
            </p>
            <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.84] tracking-[0.005em] text-[var(--bone)]">
              74 reviews.<br />
              <span className="text-[var(--amber)]">Two phrases</span> repeated.
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-[var(--bone-2)] leading-relaxed">
              &ldquo;Cheapest STAR-certified.&rdquo; &ldquo;Khang explained everything.&rdquo; Those two strings
              appear in almost every review across Yelp and smogcheck.org — 41 + 33 reviews, 5.0 stars on both
              platforms. Customer names withheld; service context preserved.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-3">
          {cards.map((c, i) => (
            <div key={i} className="border border-[var(--line)] p-1">
              <div className="bg-[var(--surface)] p-7 lg:p-8 h-full flex flex-col">
                <span className="font-display font-black text-5xl text-[var(--amber)] leading-none">&ldquo;</span>
                <p className="mt-2 text-[var(--bone)] text-lg leading-[1.45] tracking-[-0.005em] flex-1" dangerouslySetInnerHTML={{ __html: c.quote }} />
                <div className="mt-6 pt-5 border-t border-[var(--line)]">
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--steel)]">
                    {c.src}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--muted)]">
                    {c.ctx}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
