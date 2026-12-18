import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, SALON_CONTACT } from '../data/salonData';
import { SafeImage } from './SafeImage';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0E0E0E]/95 backdrop-blur-sm border-b border-[#4D4635]/70">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 h-16 sm:h-[76px] flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50] rounded-sm whitespace-nowrap shrink-0 min-w-0"
        >
          <SafeImage
            src={BRAND_ASSETS.logo}
            alt="Sagar's Unisex Salon logo"
            className="h-9 sm:h-11 w-auto object-contain rounded-sm shrink-0"
            loading="eager"
          />
          <span className="font-['Cormorant'] text-lg sm:text-2xl font-semibold text-[#F2CA50] tracking-wide whitespace-nowrap truncate">
            {SALON_CONTACT.brandName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-['Lato'] text-xs font-bold uppercase tracking-[0.08em] text-[#D0C5AF] hover:text-[#F2CA50] transition-colors duration-200 whitespace-nowrap shrink-0 relative after:content-[''] after:block after:h-px after:bg-[#F2CA50] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-[#D4AF37] text-[#241A00] font-['Lato'] text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-200 hover:bg-[#F2CA50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50] whitespace-nowrap shrink-0"
          >
            Book Appointment
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#4D4635] bg-[#20201F] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] transition-colors duration-200"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-drawer"
          className="lg:hidden bg-[#1C1B1B] border-t border-[#4D4635] px-4 py-4"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center font-['Lato'] text-sm font-bold uppercase tracking-[0.08em] text-[#D0C5AF] hover:text-[#F2CA50] py-2.5 border-b border-[#4D4635]/40 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reviews"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] flex items-center font-['Lato'] text-sm font-bold uppercase tracking-[0.08em] text-[#D0C5AF] hover:text-[#F2CA50] py-2.5 border-b border-[#4D4635]/40 transition-colors"
            >
              Reviews
            </a>
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="mt-4 min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-sm bg-[#D4AF37] text-[#241A00] font-['Lato'] text-sm font-bold uppercase tracking-[0.08em] hover:bg-[#F2CA50] transition-colors"
            >
              Book Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
