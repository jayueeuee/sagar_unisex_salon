import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowUp, Phone } from 'lucide-react';
import { BOOKING_SERVICES, SALON_CONTACT } from '../data/salonData';
import { InstagramIcon, WhatsAppIcon } from './BrandIcons';

interface FloatingActionsProps {
  selectedService: string;
}

export function FloatingActions({ selectedService }: FloatingActionsProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const safeService = BOOKING_SERVICES.includes(selectedService)
    ? selectedService
    : '';
  const waMessage = safeService
    ? `Hello Sagar's Unisex Salon, I would like to book an appointment for ${safeService}.`
    : "Hello Sagar's Unisex Salon, I would like to book an appointment.";

  const waUrl = `https://wa.me/${SALON_CONTACT.phoneDigits}?text=${encodeURIComponent(
    waMessage
  )}`;

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5"
      aria-label="Quick contact actions"
    >
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          title="Back to top"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#2A2A2A] border border-[#4D4635] text-[#F2CA50] hover:border-[#F2CA50] transition-colors duration-200 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}

      <a
        href={SALON_CONTACT.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Sagar's Unisex Salon on Instagram"
        title="Instagram"
        style={
          {
            '--fab-enter-delay': '0.35s',
            '--fab-float-delay': '1.5s',
          } as CSSProperties
        }
        className="fab-balloon group relative inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#2A2A2A] text-[#F2CA50] border border-[#F2CA50]/50 hover:border-[#F2CA50] hover:bg-[#353535]"
      >
        <span className="pointer-events-none hidden sm:block absolute right-14 px-2.5 py-1 rounded-sm bg-[#2A2A2A] border border-[#4D4635] text-[#E5E2E1] font-['Lato'] text-xs font-semibold whitespace-nowrap opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
          Instagram
        </span>
        <InstagramIcon className="w-5 h-5" />
      </a>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        title="WhatsApp Appointment"
        style={
          {
            '--fab-enter-delay': '0.2s',
            '--fab-float-delay': '1.1s',
          } as CSSProperties
        }
        className="fab-balloon group relative inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#D4AF37] text-[#241A00] border border-[#F2CA50] hover:bg-[#F2CA50]"
      >
        <span className="pointer-events-none hidden sm:block absolute right-14 px-2.5 py-1 rounded-sm bg-[#2A2A2A] border border-[#F2CA50]/50 text-[#F2CA50] font-['Lato'] text-xs font-semibold whitespace-nowrap opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
          WhatsApp
        </span>
        <WhatsAppIcon className="w-5 h-5" />
      </a>

      <a
        href={`tel:+${SALON_CONTACT.phoneDigits}`}
        aria-label="Call Sagar's Unisex Salon"
        title="Call Now"
        style={
          {
            '--fab-enter-delay': '0.1s',
            '--fab-float-delay': '0.7s',
          } as CSSProperties
        }
        className="fab-balloon group relative inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#214C70] text-[#E8F2FF] border border-[#A2CAF5]/40 hover:bg-[#083B5E] hover:border-[#F2CA50]"
      >
        <span className="pointer-events-none hidden sm:block absolute right-14 px-2.5 py-1 rounded-sm bg-[#2A2A2A] border border-[#4D4635] text-[#E5E2E1] font-['Lato'] text-xs font-semibold whitespace-nowrap opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
          Call Now
        </span>
        <Phone className="w-5 h-5" aria-hidden="true" />
      </a>
    </div>
  );
}
