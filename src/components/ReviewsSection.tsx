import { Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/salonData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-16 md:py-24 bg-[#131313] border-b border-[#4D4635]/50"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-['Lato'] text-xs font-bold uppercase tracking-[0.12em] text-[#F2CA50]">
              Google Reviews Integration
            </p>
            <h2 className="font-['Cormorant'] font-semibold text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#E5E2E1] mt-1">
              Client Testimonials
            </h2>
          </div>

          <div className="inline-flex items-center gap-3.5 px-5 py-3 rounded-md bg-[#20201F] border border-[#4D4635] self-start md:self-auto">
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="h-full bg-[#1C1B1B] border border-[#4D4635] rounded-md p-6 flex flex-col justify-between gap-5"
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
