import { CONTACT_INFO } from '../data/agencyData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#FAFAFA] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-bold text-slate-950">
            {CONTACT_INFO.brandName}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {CONTACT_INFO.locationNote} · {CONTACT_INFO.founderName}
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600" aria-label="Footer">
          <a href="#capabilities" className="hover:text-slate-950 transition-colors">
            Capabilities
          </a>
          <a href="#work" className="hover:text-slate-950 transition-colors">
            Work
          </a>
          <a href="#packages" className="hover:text-slate-950 transition-colors">
            Packages
          </a>
          <a href="#order" className="hover:text-slate-950 transition-colors">
            Order
          </a>
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-950 transition-colors font-mono tabular-nums"
          >
            {CONTACT_INFO.whatsappDisplay}
          </a>
          <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-slate-950 transition-colors">
            {CONTACT_INFO.email}
          </a>
        </nav>

        <p className="text-xs text-slate-500">
          © 2026 {CONTACT_INFO.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
