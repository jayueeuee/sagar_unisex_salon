import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Maximize2,
  Scissors,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  MENS_REELS,
  WOMENS_REELS,
  type GalleryItem,
} from '../data/salonData';
import { SafeImage } from './SafeImage';

interface VideoReelRowProps {
  title: string;
  items: GalleryItem[];
  icon: 'men' | 'women';
  onOpen: (item: GalleryItem) => void;
}

function VideoReelRow({ title, items, icon, onOpen }: VideoReelRowProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (dir: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 360);
    el.scrollBy({ left: dir === 'prev' ? -step : step, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#4D4635]/60 pb-3">
        <div className="flex items-center gap-2.5">
          {icon === 'men' ? (
            <Scissors className="w-5 h-5 text-[#F2CA50]" aria-hidden="true" />
          ) : (
            <Film className="w-5 h-5 text-[#F2CA50]" aria-hidden="true" />
          )}
          <h3 className="font-['Cormorant'] text-[28px] leading-[1.2] font-semibold text-[#E5E2E1]">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] text-[#D0C5AF]">
            {items.length} Studio Reels
          </span>
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label={`Scroll ${title}`}
          >
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label={`Scroll ${title} left`}
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#4D4635] bg-[#20201F] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] flex items-center justify-center transition-colors duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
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
        {items.map((reel) => (
          <button
            key={reel.id}
            type="button"
            onClick={() => onOpen(reel)}
            className="shrink-0 w-72 sm:w-80 snap-start group relative rounded-md overflow-hidden border border-[#4D4635] bg-[#1C1B1B] text-left transition-colors duration-200 hover:border-[#F2CA50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50] cursor-pointer"
          >
            <div className="relative overflow-hidden aspect-[4/5] bg-[#0E0E0E]">
              <video
                src={reel.src}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                aria-label={reel.alt}
                className="w-full h-full object-cover block"
              />
            </div>
            <div className="p-4 bg-[#20201F] border-t border-[#4D4635]/50 flex items-center justify-between gap-2">
              <span className="font-['Lato'] text-xs font-bold text-[#E5E2E1] truncate">
                {reel.title}
              </span>
              <Maximize2
                className="w-4 h-4 text-[#F2CA50] shrink-0"
                aria-hidden="true"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedPhotoIds, setFailedPhotoIds] = useState<string[]>([]);
  const photoTrack = useRef<HTMLDivElement | null>(null);

  const handlePhotoError = (photoId: string) => {
    setFailedPhotoIds((prev) => (prev.includes(photoId) ? prev : [...prev, photoId]));
  };

  const filteredPhotos = GALLERY_PHOTOS.filter((p) => !failedPhotoIds.includes(p.id));
  const visiblePhotos = filteredPhotos.length > 0 ? filteredPhotos : GALLERY_PHOTOS;
  const visibleGalleryItems: GalleryItem[] = [
    ...MENS_REELS,
    ...WOMENS_REELS,
    ...visiblePhotos,
  ];

  const scrollPhotos = (dir: 'prev' | 'next') => {
    const el = photoTrack.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 360);
    el.scrollBy({ left: dir === 'prev' ? -step : step, behavior: 'smooth' });
  };

  const openLightbox = (item: GalleryItem) => {
    const idx = visibleGalleryItems.findIndex((i) => i.id === item.id);
    setActiveIndex(idx >= 0 ? idx : 0);
  };

  const closeLightbox = () => setActiveIndex(null);

  const activeItem =
    activeIndex !== null ? visibleGalleryItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleGalleryItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleGalleryItems.length) % visibleGalleryItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visibleGalleryItems.length]);

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 bg-[#131313] border-b border-[#4D4635]/50"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 flex flex-col gap-12">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-['Lato'] text-xs font-bold uppercase tracking-[0.12em] text-[#F2CA50]">
              Studio Portfolio
            </p>
            <h2 className="font-['Cormorant'] font-semibold text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#E5E2E1] mt-1">
              Our Gallery
            </h2>
          </div>
          <p className="font-['Lato'] text-sm leading-[1.6] text-[#D0C5AF] max-w-md">
            Explore haircuts, groom styling, bridal makeovers, and smoothing hair
            transformations crafted inside our studio.
          </p>
        </div>

        {/* Men's Reels (Above Women's Reels, Horizontal Scroll) */}
        <VideoReelRow
          title="Men's Reels"
          items={MENS_REELS}
          icon="men"
          onOpen={openLightbox}
        />

        {/* Women's Reels (Horizontal Scroll) */}
        <VideoReelRow
          title="Women's Reels"
          items={WOMENS_REELS}
          icon="women"
          onOpen={openLightbox}
        />

        {/* Salon & Bridal Photography */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#4D4635]/60 pb-3">
            <div className="flex items-center gap-2.5">
              <Images className="w-5 h-5 text-[#F2CA50]" aria-hidden="true" />
              <h3 className="font-['Cormorant'] text-[28px] leading-[1.2] font-semibold text-[#E5E2E1]">
                Salon &amp; Bridal Photography
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] text-[#D0C5AF]">
                {visiblePhotos.length} Featured Looks
              </span>
              <div
                className="flex items-center gap-1.5"
                role="group"
                aria-label="Scroll Salon & Bridal Photography"
              >
                <button
                  type="button"
                  onClick={() => scrollPhotos('prev')}
                  aria-label="Scroll Salon & Bridal Photography left"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#4D4635] bg-[#20201F] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollPhotos('next')}
                  aria-label="Scroll Salon & Bridal Photography right"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#4D4635] bg-[#20201F] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={photoTrack}
            className="gallery-scroll-track flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {visiblePhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openLightbox(photo)}
                className="shrink-0 w-72 sm:w-80 snap-start group relative rounded-md overflow-hidden border border-[#4D4635] bg-[#1C1B1B] text-left transition-colors duration-200 hover:border-[#F2CA50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50] cursor-pointer"
              >
                <div className="overflow-hidden aspect-[4/5] bg-[#0E0E0E]">
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.title}
                    onLoadError={() => handlePhotoError(photo.id)}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 bg-[#20201F] border-t border-[#4D4635]/50 flex items-center justify-between gap-2">
                  <span className="font-['Lato'] text-xs font-bold text-[#E5E2E1] truncate">
                    {photo.title}
                  </span>
                  <ZoomIn
                    className="w-4 h-4 text-[#F2CA50] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Media Viewer"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
        >
          <div className="relative max-w-4xl w-full bg-[#1C1B1B] border border-[#F2CA50]/50 rounded-lg overflow-hidden flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#4D4635]">
              <div className="min-w-0">
                <p className="font-['Lato'] text-sm sm:text-base font-bold text-[#E5E2E1] truncate">
                  {activeItem.caption}
                </p>
                <p className="font-['Source_Code_Pro'] text-xs text-[#99907C] tabular-nums mt-0.5">
                  {activeIndex + 1} / {visibleGalleryItems.length}
                </p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery viewer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#2A2A2A] border border-[#4D4635] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0E0E0E] flex items-center justify-center p-4 max-h-[75vh] overflow-hidden">
              {activeItem.type === 'video' ? (
                <video
                  key={activeItem.id}
                  src={activeItem.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-h-[68vh] w-auto rounded-sm"
                />
              ) : (
                <SafeImage
                  src={activeItem.src}
                  alt={activeItem.caption}
                  fallbackLabel={activeItem.caption}
                  loading="eager"
                  className="max-h-[68vh] w-auto object-contain rounded-sm"
                />
              )}

              <button
                type="button"
                aria-label="Previous gallery item"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + visibleGalleryItems.length) %
                      visibleGalleryItems.length
                  )
                }
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1C1B1B]/90 border border-[#4D4635] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Next gallery item"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % visibleGalleryItems.length)
                }
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1C1B1B]/90 border border-[#4D4635] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
