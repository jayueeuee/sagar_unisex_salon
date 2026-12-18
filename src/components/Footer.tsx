import { BRAND_ASSETS, SALON_CONTACT } from '../data/salonData';
import { SafeImage } from './SafeImage';

export function Footer() {
  return (
    <footer className="bg-[#0E0E0E] border-t border-[#4D4635]/70 pt-16 pb-28 sm:pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3.5">
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Sagar's Unisex Salon Logo"
              className="h-14 w-auto object-contain rounded-sm shrink-0"
            />
            <div>
              <p className="font-['Cormorant'] text-xl font-semibold text-[#F2CA50]">
                {SALON_CONTACT.brandName}
              </p>
              <p className="font-['Lato'] text-xs font-bold text-[#D0C5AF] uppercase tracking-[0.08em]">
                {SALON_CONTACT.tagline}
              </p>
            </div>
          </div>
          <p className="font-['Lato'] text-sm leading-[1.6] text-[#D0C5AF] max-w-sm">
            Luxury hair, beard, skin, and bridal services crafted for men and women.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-['Lato'] text-xs font-bold uppercase tracking-[0.08em] text-[#F2CA50] mb-1">
            Navigation
          </h3>
          <a href="#home" className="font-['Lato'] text-sm text-[#D0C5AF] hover:text-[#F2CA50] transition-colors">
            Home
          </a>
          <a href="#about" className="font-['Lato'] text-sm text-[#D0C5AF] hover:text-[#F2CA50] transition-colors">
            About Us
          </a>
          <a href="#services" className="font-['Lato'] text-sm text-[#D0C5AF] hover:text-[#F2CA50] transition-colors">
            Our Services
          </a>
          <a href="#gallery" className="font-['Lato'] text-sm text-[#D0C5AF] hover:text-[#F2CA50] transition-colors">
            Our Gallery
          </a>
          <a href="#booking" className="font-['Lato'] text-sm text-[#D0C5AF] hover:text-[#F2CA50] transition-colors">
            Book Appointment
          </a>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-['Lato'] text-xs font-bold uppercase tracking-[0.08em] text-[#F2CA50] mb-1">
            Studio Contact
          </h3>
          <p className="font-['Lato'] text-sm text-[#D0C5AF]">
            {SALON_CONTACT.address}
          </p>
          <p className="font-['Source_Code_Pro'] text-xs text-[#D0C5AF] tabular-nums">
            WhatsApp: {SALON_CONTACT.phoneDisplay}
          </p>
          <p className="font-['Source_Code_Pro'] text-xs text-[#D0C5AF]">
            Instagram: @{SALON_CONTACT.instagramHandle}
          </p>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 mt-12 pt-6 border-t border-[#4D4635]/40 flex flex-wrap items-center justify-between gap-4">
        <p className="font-['Lato'] text-xs text-[#99907C]">
          © 2026 {SALON_CONTACT.brandName}. All rights reserved.
        </p>
        <p className="font-['Lato'] text-xs font-semibold text-[#99907C] uppercase tracking-[0.06em]">
          Unisex Salon · {SALON_CONTACT.subtitle}
        </p>
      </div>
    </footer>
  );
}
