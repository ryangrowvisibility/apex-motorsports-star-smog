const services = [
  {
    n: "01",
    t: "STAR Smog Check",
    d: "$40 STAR-certified smog inspection for cars, trucks and most light commercial vehicles. STAR-only DMV-directed inspections welcome. Inspection completed in 15 minutes on average once you are in the bay.",
    tags: ["STAR-certified", "$40 flat", "15 min avg"],
  },
  {
    n: "02",
    t: "Smog repair (failed elsewhere)",
    d: "If you failed smog at another station, this is the shop that gets you to a pass. Catalyst replacement, O₂ sensor diagnosis, EVAP system leak repair, readiness-monitor drive cycles and ECM-related fault chasing.",
    tags: ["Catalyst", "O₂ sensors", "EVAP"],
  },
  {
    n: "03",
    t: "Japanese auto repair",
    d: "Honda, Acura, Lexus, Toyota, Nissan, Infiniti — full mechanical work in the bay. Khang holds the ASE Master Technician credential, the highest individual certification in the trade. We see the same engines repeatedly so diagnostics move quickly.",
    tags: ["Honda/Acura", "Lexus/Toyota", "Nissan/Infiniti"],
  },
  {
    n: "04",
    t: "Wheel alignment",
    d: "Standard 4-wheel alignment with print-out before-and-after camber/caster/toe values. We use rack-mounted equipment, not the parking-lot guess that some shops try to charge for. Important after new tires, lowering springs or any suspension work.",
    tags: ["4-wheel", "Before/after print", "Rack-mounted"],
  },
  {
    n: "05",
    t: "Brake service",
    d: "Pads, rotors, calipers and fluid flushes on all serviced makes. If the rotors are still in spec, we say so — we will not replace usable parts for the line-item revenue. Common job, done quickly.",
    tags: ["Pads + rotors", "Caliper service", "Fluid flush"],
  },
  {
    n: "06",
    t: "Suspension & engine diagnostics",
    d: "Strut, shock and control-arm replacement; coil-spring spacers; engine misfire and check-engine-light chases. The diagnostic step is itemized separately so you know what the time is for.",
    tags: ["Struts/shocks", "Misfire chase", "OBD diagnostics"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 px-4 sm:px-8 lg:px-12 bg-[var(--bg-2)] border-y border-[var(--line)]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 lg:mb-16">
          <div>
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[var(--amber)] mb-4">
              02 · What we fix
            </p>
            <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.84] tracking-[0.005em] text-[var(--bone)]">
              Six bays of work.
            </h2>
          </div>
          <p className="lg:max-w-sm text-[var(--bone-2)] leading-relaxed">
            Smog inspection up front. Mechanical repair in the back. Same shop, same technician — which is why the smog → repair handoff doesn&apos;t involve a tow truck.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {services.map((s, i) => (
            <div
              key={i}
              className="group border border-[var(--line)] p-1 hover:border-[var(--steel)] transition-colors duration-200"
            >
              <div className="bg-[var(--surface)] p-6 lg:p-7 h-full flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--steel)]">
                    Module {s.n}
                  </span>
                  <span className="h-px flex-1 bg-[var(--line)] mx-3" />
                  <span className="h-2 w-2 bg-[var(--green)] blink" aria-hidden />
                </div>
                <h3 className="font-display font-black text-2xl text-[var(--bone)] uppercase tracking-[0.02em] leading-tight">
                  {s.t}
                </h3>
                <p className="mt-4 text-[var(--bone-2)] text-[15px] leading-relaxed flex-1">
                  {s.d}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--bone-2)] border border-[var(--line-soft)] px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
