export default function Footer() {
  return (
    <footer className="relative bg-[var(--bg-2)] border-t border-[var(--line)] px-4 sm:px-8 lg:px-12 py-12">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center bg-[var(--amber)] text-[var(--bg)] font-display font-black text-lg">A</span>
            <span className="font-display font-black text-base tracking-[0.04em] uppercase text-[var(--bone)]">
              Apex Motorsports
            </span>
          </div>
          <p className="mt-4 max-w-md text-[var(--bone-2)] text-sm leading-relaxed">
            STAR-certified Smog Check station and ASE-Master auto repair shop on Florin Road, south Sacramento.
            $40 smog, Honda/Acura/Lexus/Toyota/Nissan/Infiniti repair, since 2021.
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--muted)] mb-4">Find us</p>
          <ul className="space-y-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--bone)]">
            <li><a href="tel:+19168589690" className="hover:text-[var(--amber)] transition-colors">(916) 858-9690</a></li>
            <li>2680 Florin Rd #107</li>
            <li>Sacramento, CA 95822</li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[var(--muted)] mb-4">Social</p>
          <ul className="space-y-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--bone)]">
            <li><a href="https://www.instagram.com/apexmotorsports916/" target="_blank" rel="noreferrer" className="hover:text-[var(--amber)] transition-colors">Instagram</a></li>
            <li><a href="https://www.yelp.com/biz/apex-motorsports-smog-station-sacramento-3" target="_blank" rel="noreferrer" className="hover:text-[var(--amber)] transition-colors">Yelp</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-12 pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row gap-3 justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--muted)]">
        <span>© {new Date().getFullYear()} Apex Autosports LLC · Sacramento City Lic #1100202</span>
        <span>Apex Autosports LLC · STAR ID active since 2021-05-22</span>
      </div>
    </footer>
  );
}
