const steps = [
  {
    n: "01",
    t: "You arrive on Florin Road",
    d: "Suite #107 in the 2680 Florin Road complex. Look for the steel bay doors. Friendly is not a marketing word here — you will be greeted by Khang himself most of the time.",
  },
  {
    n: "02",
    t: "We hook up the BAR scanner",
    d: "California-mandated STAR equipment is plugged into the OBD-II port. Sensors, monitors, idle and emissions data flow into the state database. This is the part that other shops cannot do.",
  },
  {
    n: "03",
    t: "Inspection runs ~15 minutes",
    d: "Tailpipe is sampled where applicable. Visual checks are done on the EVAP system, catalytic converter, and underhood emissions hardware. The state gets a copy. So do you.",
  },
  {
    n: "04",
    t: "Pass — or repair quote",
    d: "Pass: certificate is filed with the DMV immediately, you walk out. Fail: we walk you to the bay, show you the cause on paper, and quote the repair. No emotional pressure to schedule it.",
  },
  {
    n: "05",
    t: "Repair in the same shop",
    d: "If you say yes, the repair is done here by Khang. ASE Master credential means we have tested at the top of the trade across all major systems. We do not subcontract. We do not transfer your car elsewhere.",
  },
  {
    n: "06",
    t: "Re-inspect and certify",
    d: "Once the repair is complete and the readiness monitors have cycled, we re-run the STAR inspection. Final certificate is filed. You drive home with a current-year tag.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 lg:py-32 px-4 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl mb-14">
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[var(--amber)] mb-4">
            03 · How it runs
          </p>
          <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.84] tracking-[0.005em] text-[var(--bone)]">
            Six steps.<br />
            <span className="text-[var(--steel)]">In and out.</span>
          </h2>
        </div>

        <ol className="grid lg:grid-cols-3 gap-3">
          {steps.map((step, i) => (
            <li key={i} className="border border-[var(--line)] p-1 hover:border-[var(--amber)] transition-colors duration-200">
              <div className="bg-[var(--surface)] p-6 lg:p-7 h-full flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-display font-black text-5xl text-[var(--amber)] leading-none">
                    {step.n}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--muted)]">
                    Step {i + 1} of 6
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-[var(--bone)] uppercase tracking-[0.04em] leading-tight">
                  {step.t}
                </h3>
                <p className="mt-3 text-[var(--bone-2)] text-sm leading-relaxed">
                  {step.d}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
