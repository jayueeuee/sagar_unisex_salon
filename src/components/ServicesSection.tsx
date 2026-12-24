import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Maximize2,
  Scissors,
  Sparkles,
  X,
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
  onOpenVideo: (service: ServiceItem) => void;
}

function AutoPlayServiceVideo({ src, alt }: { src: string; alt: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore browser autoplay restrictions
      });
    }
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      autoPlay
      loop
      playsInline
      preload="auto"
      aria-label={alt}
      className="w-full h-full object-cover object-top block"
    />
  );
}

function ServiceRow({
  id,
  title,
  countLabel,
  icon,
  services,
  onSelectService,
  onOpenVideo,
}: ServiceRowProps) {
  const [failedIds, setFailedIds] = useState<string[]>([]);

  const handleImageError = (serviceId: string) => {
    setFailedIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
  };

  const filteredServices = services.filter(
    (s) => Boolean(s.video) || !failedIds.includes(s.id)
  );
  const visibleServices = filteredServices.length > 0 ? filteredServices : services;
  const resolvedCountLabel =
    visibleServices.length === services.length
      ? countLabel
      : `${visibleServices.length} Services`;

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

        <span className="font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] text-[#D0C5AF]">
          {resolvedCountLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
        {visibleServices.map((service) => {
          const isVideoCard = Boolean(service.video);

          return (
            <article
              key={service.id}
              onClick={isVideoCard ? () => onOpenVideo(service) : undefined}
              className={`h-full group bg-[#20201F] border border-[#4D4635] rounded-md overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-[#F2CA50] ${
                isVideoCard ? 'cursor-pointer' : ''
              }`}
            >
              {service.video ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenVideo(service);
                  }}
                  aria-label={`Watch ${service.title} video`}
                  className="relative overflow-hidden bg-[#1C1B1B] aspect-[4/5] w-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50]"
                >
                  <AutoPlayServiceVideo src={service.video} alt={service.alt} />
                  <span
                    className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-[#1C1B1B]/85 border border-[#F2CA50]/60 text-[#F2CA50] flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>
              ) : (
                <div className="overflow-hidden bg-[#1C1B1B] aspect-[4/5]">
                  <SafeImage
                    src={service.image}
                    alt={service.alt}
                    fallbackLabel={service.title}
                    onLoadError={() => handleImageError(service.id)}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}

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
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(service.bookingValue);
                    }}
                    className="inline-flex items-center gap-1.5 text-[#F2CA50] font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] hover:underline cursor-pointer"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeVideo, setActiveVideo] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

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
          onOpenVideo={setActiveVideo}
        />

        <ServiceRow
          id="services-womens-block"
          title="Women's Services"
          countLabel={`${WOMENS_SERVICES.length} Services`}
          icon="women"
          services={WOMENS_SERVICES}
          onSelectService={onSelectService}
          onOpenVideo={setActiveVideo}
        />
      </div>

      {/* Service Video Lightbox */}
      {activeVideo && activeVideo.video && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVideo.title} Video Viewer`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveVideo(null);
          }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
        >
          <div className="relative max-w-3xl w-full bg-[#1C1B1B] border border-[#F2CA50]/50 rounded-lg overflow-hidden flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#4D4635]">
              <div className="min-w-0">
                <p className="font-['Lato'] text-sm sm:text-base font-bold text-[#E5E2E1] truncate">
                  {activeVideo.title}
                </p>
                <p className="font-['Lato'] text-xs text-[#D0C5AF] truncate mt-0.5">
                  {activeVideo.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close service video viewer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#2A2A2A] border border-[#4D4635] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-[#0E0E0E] flex items-center justify-center p-4 max-h-[75vh] overflow-hidden">
              <video
                key={activeVideo.id}
                src={activeVideo.video}
                controls
                autoPlay
                loop
                playsInline
                className="max-h-[68vh] w-auto rounded-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
