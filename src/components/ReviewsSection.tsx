import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/salonData';

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (direction: 'prev' | 'next') => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.min(track.clientWidth * 0.85, 380);
    track.scrollBy({
      left: direction === 'prev' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="reviews"
      className="py-16 md:py-24 bg-[#131313] border-b border-[#4D4635]/50"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#4D4635]/60 pb-6">
          <div>
            <p className="font-['Lato'] text-xs font-bold uppercase tracking-[0.12em] text-[#F2CA50]">
              Google Reviews Integration
            </p>
            <h2 className="font-['Cormorant'] font-semibold text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#E5E2E1] mt-1">
              Client Testimonials
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-3.5 px-5 py-3 rounded-md bg-[#20201F] border border-[#4D4635]">
              <Star
                className="w-6 h-6 text-[#F2CA50] fill-[#F2CA50] shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-['Source_Code_Pro'] text-sm font-semibold text-[#E5E2E1] tabular-nums">
                  4.9 / 5.0 · 240+ Reviews
                </p>
                <p className="font-['Lato'] text-xs text-[#D0C5AF]">
                  Verified Google Reviews
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Scroll Client Testimonials">
              <button
                type="button"
                onClick={() => handleScroll('prev')}
                aria-label="Scroll reviews left"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#4D4635] bg-[#20201F] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('next')}
                aria-label="Scroll reviews right"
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
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="shrink-0 w-72 sm:w-80 lg:w-[360px] snap-start bg-[#1C1B1B] border border-[#4D4635] rounded-md p-6 flex flex-col justify-between gap-5 transition-colors duration-200 hover:border-[#F2CA50]"
            >
              <div className="flex flex-col gap-3">
                <div
                  className="flex items-center gap-1 text-[#F2CA50]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#F2CA50]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-['Lato'] text-sm leading-[1.65] text-[#D0C5AF] italic">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#4D4635]/60 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-['Lato'] text-xs font-bold text-[#E5E2E1] truncate">
                    {review.author}
                  </p>
                  <p className="font-['Lato'] text-xs text-[#99907C] truncate">
                    {review.service}
                  </p>
                </div>
                <span className="font-['Source_Code_Pro'] text-xs text-[#99907C] tabular-nums shrink-0">
                  {review.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
