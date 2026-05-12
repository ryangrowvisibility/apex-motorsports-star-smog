"use client";

import { useState } from "react";

const items = [
  {
    q: "What does the STAR designation actually mean?",
    a: "California's Bureau of Automotive Repair certifies a subset of smog stations as STAR. STAR-only stations are scrutinized more closely — they are audited on emissions inspection accuracy and must maintain a strong pass-rate profile. The DMV directs roughly 2 in 10 vehicles to STAR stations for renewal. Apex holds an active STAR certification through Apex Autosports LLC.",
  },
  {
    q: "How much is a smog check?",
    a: "$40 flat for most cars and light trucks. This is the most common quoted number in our reviews across Yelp and smogcheck.org. Some specialty vehicles (older diesels, certain commercial weight classes) are priced slightly different — call us, we will quote on the phone before you drive in.",
  },
  {
    q: "What does ASE Master mean?",
    a: "Automotive Service Excellence (ASE) Master Technician is the highest individual credential in U.S. auto repair. To earn it, a technician has to pass certification exams across all eight major automotive systems — engine repair, transmission, brakes, electrical, heating/AC, suspension/steering, engine performance, and manual drivetrain. Khang is an ASE Master.",
  },
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome for smog inspections — most are done in 15 minutes if a bay is open. For repair work it is best to call ahead so we can have a bay scheduled and the right parts staged. (916) 858-9690.",
  },
  {
    q: "What hours are you open?",
    a: "Verify on Yelp before you drive in. We are typically open weekdays during normal business hours and on Saturdays. Sunday closed. Hours can shift seasonally — calling ahead is faster than waiting on a website to update.",
  },
  {
    q: "What if I fail the inspection?",
    a: "We walk you to the bay, show you the cause in the data, and quote the repair. There is no pressure to schedule it with us, but the convenience is real — we are an ASE Master shop, so the repair and the re-inspection can both be done here. Catalysts, O₂ sensors, EVAP system leaks, readiness drive cycles.",
  },
  {
    q: "Are you a dealer alternative?",
    a: "For Honda, Acura, Lexus, Toyota, Nissan and Infiniti — yes. Master technician level work at independent-shop pricing. We do not service European luxury or domestic V8s; that is intentional.",
  },
  {
    q: "Do you do oil changes and brakes?",
    a: "Yes. Routine maintenance and brake work fall well within the bay. Most customers find us for a smog and stay for the rest because the Yelp quote was honored without surprise.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 lg:py-32 px-4 sm:px-8 lg:px-12 bg-[var(--bg-2)] border-y border-[var(--line)]">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[var(--amber)] mb-4">
            06 · Questions answered
          </p>
          <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.86] tracking-[0.005em] text-[var(--bone)]">
            Before you call.
          </h2>
        </div>

        <div className="space-y-2">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border border-[var(--line)] p-1">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full bg-[var(--surface)] hover:bg-[var(--surface-2)] text-left p-5 lg:p-6 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--steel)] mt-1 tabular-nums">
                      Q{String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display font-bold text-lg lg:text-xl text-[var(--bone)] uppercase tracking-[0.02em]">
                        {item.q}
                      </h3>
                      <div className={`grid transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0 mt-0"}`}>
                        <div className="overflow-hidden">
                          <p className="text-[var(--bone-2)] leading-relaxed pb-1">{item.a}</p>
                        </div>
                      </div>
                    </div>
                    <span className={`flex h-7 w-7 items-center justify-center border transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? "bg-[var(--amber)] border-[var(--amber)] text-[var(--bg)]" : "border-[var(--line)] text-[var(--bone-2)]"}`}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`${isOpen ? "rotate-45" : ""} transition-transform duration-200`}>
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
