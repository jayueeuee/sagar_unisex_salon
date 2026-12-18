import {
  Camera,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { SALON_CONTACT } from '../data/salonData';
import { WhatsAppIcon } from './BrandIcons';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-[#131313] border-b border-[#4D4635]/50"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Direct Contact */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <p className="font-['Lato'] text-xs font-bold uppercase tracking-[0.12em] text-[#F2CA50]">
              Connect With Us
            </p>
            <h2 className="font-['Cormorant'] font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] text-[#E5E2E1] mt-1">
              Visit or Message the Studio
            </h2>
          </div>

          <div className="bg-[#1C1B1B] border border-[#4D4635] rounded-md p-6 flex flex-col gap-5 flex-1">
            <div className="flex items-start gap-3.5">
              <MapPin
                className="w-5 h-5 text-[#F2CA50] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-['Lato'] text-sm font-bold text-[#E5E2E1]">
                  Studio Address
                </h3>
                <p className="font-['Lato'] text-sm text-[#D0C5AF] mt-1 leading-[1.55]">
                  {SALON_CONTACT.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock
                className="w-5 h-5 text-[#F2CA50] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-['Lato'] text-sm font-bold text-[#E5E2E1]">
                  Opening Hours
                </h3>
                <p className="font-['Source_Code_Pro'] text-xs text-[#D0C5AF] mt-1 tabular-nums">
                  {SALON_CONTACT.hours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone
                className="w-5 h-5 text-[#F2CA50] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-['Lato'] text-sm font-bold text-[#E5E2E1]">
                  Phone &amp; WhatsApp
                </h3>
                <a
                  href={`tel:+${SALON_CONTACT.phoneDigits}`}
                  className="font-['Source_Code_Pro'] text-sm text-[#D0C5AF] hover:text-[#F2CA50] transition-colors mt-1 tabular-nums inline-block"
                >
                  {SALON_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Camera
                className="w-5 h-5 text-[#F2CA50] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-['Lato'] text-sm font-bold text-[#E5E2E1]">
                  Instagram
                </h3>
                <a
                  href={SALON_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Source_Code_Pro'] text-sm text-[#D0C5AF] hover:text-[#F2CA50] transition-colors mt-1 inline-block"
                >
                  @{SALON_CONTACT.instagramHandle}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 mt-auto border-t border-[#4D4635]/60">
              <a
                href={SALON_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-[#214C70] text-[#E8F2FF] border border-[#A2CAF5]/30 font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] hover:bg-[#083B5E] transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Follow on Instagram</span>
              </a>
              <a
                href={`https://wa.me/${SALON_CONTACT.phoneDigits}?text=${encodeURIComponent(
                  "Hello Sagar's Unisex Salon, I would like to enquire about an appointment."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-[#D4AF37] text-[#241A00] font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] hover:bg-[#F2CA50] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>

        {/* Map Card */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="bg-[#1C1B1B] border border-[#4D4635] rounded-md overflow-hidden flex flex-col h-full">
            <div className="p-4 sm:px-5 bg-[#20201F] border-b border-[#4D4635] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-[#F2CA50]" aria-hidden="true" />
                <span className="font-['Lato'] text-sm sm:text-base font-bold text-[#E5E2E1]">
                  Find Us on Google Maps
                </span>
              </div>
              <a
                href={SALON_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-[#F2CA50] text-[#F2CA50] font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] hover:bg-[#F2CA50]/10 transition-colors whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="relative min-h-[340px] flex-1 bg-[#0E0E0E]">
              <iframe
                title="Sagar's Unisex Salon Location Map"
                src={SALON_CONTACT.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                allowFullScreen
                className="w-full h-full min-h-[340px] border-0 block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
