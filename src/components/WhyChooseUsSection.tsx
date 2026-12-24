import { useState } from 'react';
import { Armchair, Gem, ShieldCheck, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_US, type WhyChooseItem } from '../data/salonData';
import { SafeImage } from './SafeImage';

function PillarIcon({ icon }: { icon: WhyChooseItem['icon'] }) {
  switch (icon) {
    case 'verified':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'sanitizer':
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
    case 'diamond':
      return <Gem className="w-5 h-5" aria-hidden="true" />;
    case 'chair':
      return <Armchair className="w-5 h-5" aria-hidden="true" />;
  }
}

export function WhyChooseUsSection() {
  const [failedIds, setFailedIds] = useState<string[]>([]);

  const handleImageError = (id: string) => {
    setFailedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const filteredItems = WHY_CHOOSE_US.filter((item) => !failedIds.includes(item.id));
  const visibleItems = filteredItems.length > 0 ? filteredItems : WHY_CHOOSE_US;

  return (
    <section
      id="why-us"
      className="py-16 md:py-24 bg-[#0E0E0E] border-b border-[#4D4635]/50"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 flex flex-col gap-12">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-['Lato'] text-xs font-bold uppercase tracking-[0.12em] text-[#F2CA50]">
            The Sagar&apos;s Standard
          </p>
          <h2 className="font-['Cormorant'] font-semibold text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#E5E2E1] mt-1">
            Why Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group h-full bg-[#1C1B1B] border border-[#4D4635] rounded-md overflow-hidden flex flex-col transition-colors duration-200 hover:border-[#F2CA50]"
            >
              <div className="overflow-hidden bg-[#20201F]">
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  fallbackLabel={item.title}
                  onLoadError={() => handleImageError(item.id)}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#083B5E] border border-[#F2CA50]/40 flex items-center justify-center text-[#F2CA50] shrink-0">
                    <PillarIcon icon={item.icon} />
                  </div>
                  <h3 className="font-['Lato'] text-lg font-bold text-[#E5E2E1]">
                    {item.title}
                  </h3>
                </div>
                <p className="font-['Lato'] text-sm leading-[1.6] text-[#D0C5AF]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
