import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onRequestEstimate: (serviceId?: string) => void;
}

export function Navbar({ onRequestEstimate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = (targetId: string) => {
    setMobileOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-[#DFE3DC]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#121814] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#165B38]"
        >
          Miles Tree LLC
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#46524A]"
        >
          <a
            href="#services"
            className="hover:text-[#121814] hover:underline underline-offset-4 decoration-[#165B38] transition-colors whitespace-nowrap shrink-0"
          >
            Services
          </a>
          <a
            href="#standards"
            className="hover:text-[#121814] hover:underline underline-offset-4 decoration-[#165B38] transition-colors whitespace-nowrap shrink-0"
          >
            Standards
          </a>
          <a
            href="#service-area"
            className="hover:text-[#121814] hover:underline underline-offset-4 decoration-[#165B38] transition-colors whitespace-nowrap shrink-0"
          >
            Service Area
          </a>
          <a
            href="#faq"
            className="hover:text-[#121814] hover:underline underline-offset-4 decoration-[#165B38] transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onRequestEstimate()}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#165B38] hover:bg-[#10452A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B38]"
          >
            <span>Request Free Estimate</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DFE3DC] bg-white text-[#121814] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DFE3DC] bg-white px-5 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#121814]">
            <button
              type="button"
              onClick={() => handleMobileNav('services')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-[#F7F7F5] cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav('standards')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-[#F7F7F5] cursor-pointer"
            >
              Standards
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav('service-area')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-[#F7F7F5] cursor-pointer"
            >
              Service Area
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav('faq')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-[#F7F7F5] cursor-pointer"
            >
              FAQ
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestEstimate();
            }}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#165B38] hover:bg-[#10452A] rounded-lg transition-colors cursor-pointer"
          >
            Request Free Estimate
          </button>
        </div>
      )}
    </header>
  );
}
