import { useRef } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  MENS_SERVICES,
  WOMENS_SERVICES,
  type ServiceItem,
} from '../data/salonData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (bookingValue: string) => void;
}

interface ServiceRowProps {
  id: string;
  title: string;
  countLabel: string;
  icon: 'men' | 'women';
  services: ServiceItem[];
  onSelectService: (bookingValue: string) => void;
}

function ServiceRow({
  id,
  title,
  countLabel,
  icon,
  services,
  onSelectService,
}: ServiceRowProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (direction: 'prev' | 'next') => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.min(track.clientWidth * 0.85, 360);
    track.scrollBy({
      left: direction === 'prev' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <div id={id} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#4D4635]/60 pb-3">
        <div className="flex items-center gap-2.5">
          {icon === 'men' ? (
            <Scissors className="w-5 h-5 text-[#F2CA50]" aria-hidden="true" />
          ) : (
            <Sparkles className="w-5 h-5 text-[#F2CA50]" aria-hidden="true" />
          )}
          <h3 className="font-['Cormorant'] text-[28px] leading-[1.2] font-semibold text-[#E5E2E1]">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] text-[#D0C5AF]">
            {countLabel}
          </span>
          <div className="flex items-center gap-1.5" role="group" aria-label={`Scroll ${title}`}>
            <button
              type="button"
              onClick={() => handleScroll('prev')}
              aria-label={`Scroll ${title} left`}
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#4D4635] bg-[#20201F] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] flex items-center justify-center transition-colors duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('next')}
              aria-label={`Scroll ${title} right`}
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#4D4635] bg-[#20201F] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] flex items-center justify-center transition-colors duration-200 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="gallery-scroll-track flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
      >
        {services.map((service) => (
          <article
            key={service.id}
            className="shrink-0 w-72 sm:w-80 lg:w-[340px] snap-start group bg-[#20201F] border border-[#4D4635] rounded-md overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-[#F2CA50]"
          >
            <div className="overflow-hidden bg-[#1C1B1B] aspect-[4/5]">
              <SafeImage
                src={service.image}
                alt={service.alt}
                fallbackLabel={service.title}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="p-6 flex flex-col justify-between gap-4 flex-1">
              <div className="flex flex-col gap-2">
                <h4 className="font-['Lato'] text-lg font-bold leading-[1.3] text-[#E5E2E1]">
                  {service.title}
                </h4>
                <p className="font-['Lato'] text-xs text-[#99907C] tabular-nums">
                  {service.duration}
                </p>
                <p className="font-['Lato'] text-sm leading-[1.6] text-[#D0C5AF]">
                  {service.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#4D4635]/60">
                <button
                  type="button"
                  onClick={() => onSelectService(service.bookingValue)}
                  className="inline-flex items-center gap-1.5 text-[#F2CA50] font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] hover:underline cursor-pointer"
                >
                  <span>Book Service</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-16 md:py-24 bg-[#0E0E0E] border-b border-[#4D4635]/50"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#4D4635] pb-6">
          <div>
            <p className="font-['Lato'] text-xs font-bold uppercase tracking-[0.12em] text-[#F2CA50]">
              Curated Menu
            </p>
            <h2 className="font-['Cormorant'] font-semibold text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#E5E2E1] mt-1">
              Our Signature Services
            </h2>
          </div>
          <p className="font-['Lato'] text-sm leading-[1.6] text-[#D0C5AF] max-w-md">
            Dedicated grooming, hair care, and bridal menus for men and women. Contact
            our studio for custom consultations and package details.
          </p>
        </div>

        <ServiceRow
          id="services-mens-block"
          title="Men's Services"
          countLabel={`${MENS_SERVICES.length} Services`}
          icon="men"
          services={MENS_SERVICES}
          onSelectService={onSelectService}
        />

        <ServiceRow
          id="services-womens-block"
          title="Women's Services"
          countLabel={`${WOMENS_SERVICES.length} Services`}
          icon="women"
          services={WOMENS_SERVICES}
          onSelectService={onSelectService}
        />
      </div>
    </section>
  );
}
