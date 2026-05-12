"use client";

import { useState, useEffect } from "react";

const nav = [
  { href: "#smog", label: "STAR Smog" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-4 pt-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-md px-4 py-2.5">
          <a href="#top" className="flex items-center gap-3 group">
            <span className="flex h-7 w-7 items-center justify-center bg-[var(--amber)] text-[var(--bg)] font-display font-black text-base tracking-tighter">
              A
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-black text-[15px] tracking-[0.04em] uppercase text-[var(--bone)]">
                APEX MOTORSPORTS
              </span>
              <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--steel)] mt-0.5">
                STAR ★ ASE MASTER ★ SACRAMENTO
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--bone-2)] hover:text-[var(--amber)] transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:+19168589690"
              className="group hidden sm:inline-flex items-center gap-2 bg-[var(--amber)] text-[var(--bg)] pl-3.5 pr-2 py-1.5 font-display font-bold text-[13px] tracking-[0.06em] uppercase active:scale-[0.97] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
            >
              <span>Call Khang</span>
              <span className="flex h-5 w-5 items-center justify-center bg-[var(--bg)] text-[var(--amber)]">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </span>
            </a>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="lg:hidden relative w-9 h-9 border border-[var(--line)] flex items-center justify-center"
            >
              <span className={`absolute h-px w-4 bg-[var(--bone)] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${open ? "rotate-45 translate-y-0" : "-translate-y-[5px]"}`} />
              <span className={`absolute h-px w-4 bg-[var(--bone)] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${open ? "-rotate-45 translate-y-0" : "translate-y-[5px]"}`} />
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-30 bg-[var(--bg)] grid-bg transition-opacity duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex flex-col gap-3 px-6 pt-28 pb-12 h-full">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`font-display font-black text-5xl tracking-[0.02em] uppercase text-[var(--bone)] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
