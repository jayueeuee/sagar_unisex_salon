import { Award, Gem, Users } from 'lucide-react';
import { BRAND_ASSETS } from '../data/salonData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-[#131313] border-b border-[#4D4635]/50"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Certification Portrait */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="rounded-md overflow-hidden border border-[#F2CA50]/40 bg-[#1C1B1B]">
            <SafeImage
              src={BRAND_ASSETS.founderCertification}
              alt="Sagar's Unisex Salon founder receiving professional hair and beauty certification"
              className="w-full h-auto object-cover object-top aspect-[4/5]"
            />
            <div className="p-4 bg-[#20201F] border-t border-[#4D4635]/60 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <Award className="w-5 h-5 text-[#F2CA50] shrink-0" aria-hidden="true" />
                <span className="font-['Lato'] text-xs font-bold text-[#E5E2E1] uppercase tracking-[0.06em] truncate">
                  Certified Hair &amp; Beauty Studio
                </span>
              </div>
              <span className="font-['Lato'] text-xs font-semibold text-[#A2CAF5] shrink-0">
                Accredited
              </span>
            </div>
          </div>
        </div>

        {/* Story & Highlights */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Sagar's Unisex Salon Crest"
              className="w-20 h-20 p-1.5 bg-[#0E0E0E] object-contain rounded-sm border border-[#4D4635] shrink-0"
            />
            <div>
              <p className="font-['Lato'] text-xs font-bold uppercase tracking-[0.12em] text-[#F2CA50]">
                Our Story &amp; Craft
              </p>
              <h2 className="font-['Cormorant'] font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#E5E2E1] mt-1 text-balance">
                Where Precision Meets Timeless Luxury
              </h2>
            </div>
          </div>

          <p className="font-['Lato'] text-base leading-[1.65] text-[#D0C5AF] max-w-3xl text-pretty">
            Sagar&apos;s Unisex Salon was founded with a singular vision: to deliver
            international-grade hair, skin, and bridal artistry in an atmosphere of
            refined comfort for both men and women. Every consultation begins with
            listening closely to your personal style, hair texture, and occasion.
          </p>

          <p className="font-['Lato'] text-base leading-[1.65] text-[#D0C5AF] max-w-3xl text-pretty">
            Backed by certified training in advanced keratin, hair botox, and modern
            color chemistry, our studio pairs proven techniques with disciplined
            hygiene and attentive hospitality.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-[#1C1B1B] border border-[#4D4635] rounded-md p-5 flex items-start gap-4">
              <Gem className="w-6 h-6 text-[#F2CA50] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-['Lato'] text-base font-bold text-[#E5E2E1]">
                  Tailored Consultations
                </h3>
                <p className="font-['Lato'] text-sm leading-[1.55] text-[#D0C5AF] mt-1">
                  Bespoke styling plans suited to your face shape, tone, and lifestyle.
                </p>
              </div>
            </div>

            <div className="bg-[#1C1B1B] border border-[#4D4635] rounded-md p-5 flex items-start gap-4">
              <Users className="w-6 h-6 text-[#F2CA50] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-['Lato'] text-base font-bold text-[#E5E2E1]">
                  Unisex Sanctuary
                </h3>
                <p className="font-['Lato'] text-sm leading-[1.55] text-[#D0C5AF] mt-1">
                  Dedicated grooming, hair, and bridal zones crafted for men and women.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
