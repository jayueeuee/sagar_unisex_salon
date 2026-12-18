import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { BOOKING_SERVICES, SALON_CONTACT, TIME_SLOTS } from '../data/salonData';

const LEGACY_STORAGE_KEY = 'sagars_salon_bookings_v2';
const SUBMIT_COOLDOWN_MS = 2500;
const MAX_NAME_LENGTH = 80;
const MAX_PHONE_LENGTH = 15;
const MAX_MESSAGE_LENGTH = 500;
const SAFE_NAME_PATTERN = /^[\p{L}\p{M} .'-]{2,80}$/u;
const SAFE_PHONE_CHARS_PATTERN = /^[0-9+\-\s]+$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_SERVICES = new Set<string>(BOOKING_SERVICES);
const ALLOWED_SLOTS = new Set<string>(TIME_SLOTS);

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split('T')[0];
}

function getMaxDateIso(): string {
  const future = new Date();
  future.setFullYear(future.getFullYear() + 1);
  const offset = future.getTimezoneOffset() * 60000;
  return new Date(future.getTime() - offset).toISOString().split('T')[0];
}

function isValidUpcomingIsoDate(value: string, minDate: string, maxDate: string): boolean {
  if (!ISO_DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  if (parsed.toISOString().split('T')[0] !== value) return false;
  return value >= minDate && value <= maxDate;
}

function stripControlChars(value: string, allowNewlines: boolean): string {
  return Array.from(value)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      if (allowNewlines && (code === 10 || code === 13)) return true;
      return code >= 32 && code !== 127;
    })
    .join('');
}

function sanitizeText(value: string, maxLength: number, allowNewlines = false): string {
  return stripControlChars(value, allowNewlines)
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

function openWhatsAppRedirect(url: string) {
  if (!url.startsWith(`https://wa.me/${SALON_CONTACT.phoneDigits}?text=`)) {
    return;
  }
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

interface BookingSectionProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
  message?: string;
}

export function BookingSection({
  selectedService,
  onServiceChange,
}: BookingSectionProps) {
  const todayStr = useMemo(() => getTodayIso(), []);
  const maxDateStr = useMemo(() => getMaxDateIso(), []);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayStr);
  const [slot, setSlot] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [showConfirmedToast, setShowConfirmedToast] = useState(false);
  const [isCoolingDown, setIsCoolingDown] = useState(false);
  const cooldownTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Ignore storage access errors in restricted browsers
    }

    return () => {
      if (cooldownTimerRef.current !== null) {
        window.clearTimeout(cooldownTimerRef.current);
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isCoolingDown) return;

    // Silently ignore automated bot submissions filling the hidden field
    if (companyWebsite.trim().length > 0) {
      return;
    }

    const nextErrors: FormErrors = {};
    const sanitizedName = sanitizeText(name, MAX_NAME_LENGTH);
    const trimmedPhone = stripControlChars(phone, false).trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    const sanitizedMessage = sanitizeText(message, MAX_MESSAGE_LENGTH, true);

    if (!SAFE_NAME_PATTERN.test(sanitizedName)) {
      nextErrors.name = 'Please enter a valid full name (letters only, 2–80 characters).';
    }
    if (
      !SAFE_PHONE_CHARS_PATTERN.test(trimmedPhone) ||
      digitsOnly.length < 10 ||
      digitsOnly.length > 15
    ) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!ALLOWED_SERVICES.has(selectedService)) {
      nextErrors.service = 'Please select a salon service from the list.';
    }
    if (!isValidUpcomingIsoDate(date, todayStr, maxDateStr)) {
      nextErrors.date = 'Please select a valid upcoming date within the next year.';
    }
    if (!ALLOWED_SLOTS.has(slot)) {
      nextErrors.time = 'Please choose a preferred time slot.';
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      nextErrors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const lines = [
      `Hello ${SALON_CONTACT.brandName}!`,
      '',
      'Appointment Details:',
      `Name: ${sanitizedName}`,
      `Mobile: ${trimmedPhone}`,
      `Service: ${selectedService}`,
      `Date: ${date}`,
      `Preferred Time: ${slot}`,
      `Salon Hours: ${SALON_CONTACT.hours}`,
    ];
    if (sanitizedMessage) {
      lines.push(`Message: ${sanitizedMessage}`);
    }

    const waUrl = `https://wa.me/${SALON_CONTACT.phoneDigits}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;

    setIsCoolingDown(true);
    cooldownTimerRef.current = window.setTimeout(() => {
      setIsCoolingDown(false);
    }, SUBMIT_COOLDOWN_MS);

    setShowConfirmedToast(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setShowConfirmedToast(false);
    }, 4000);

    setName('');
    setPhone('');
    setDate(todayStr);
    setSlot('');
    setMessage('');
    setCompanyWebsite('');
    setErrors({});

    openWhatsAppRedirect(waUrl);
  };

  return (
    <section
      id="booking"
      className="py-16 md:py-24 bg-[#0E0E0E] border-b border-[#4D4635]/50"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="bg-[#1C1B1B] border border-[#F2CA50]/40 rounded-lg p-5 sm:p-8 lg:p-10 flex flex-col gap-8">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-2">
            <p className="font-['Lato'] text-xs font-bold uppercase tracking-[0.12em] text-[#F2CA50]">
              Reserve Your Visit
            </p>
            <h2 className="font-['Cormorant'] font-semibold text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#E5E2E1]">
              Book Your Appointment
            </h2>
            <p className="font-['Lato'] text-sm leading-[1.6] text-[#D0C5AF] mt-1">
              Select your preferred service, date, and time slot to request your
              appointment at {SALON_CONTACT.brandName}.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
              {/* Hidden honeypot field against automated spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </label>
              </div>

              {/* Customer Name */}
              <label className="flex flex-col gap-1.5">
                <span className="font-['Lato'] text-xs font-bold text-[#D0C5AF] uppercase tracking-[0.06em]">
                  Customer Name *
                </span>
                <input
                  type="text"
                  value={name}
                  maxLength={MAX_NAME_LENGTH}
                  autoComplete="name"
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-sm bg-[#0E0E0E] border border-[#4D4635] text-[#E5E2E1] placeholder:text-[#99907C] px-4 py-3 text-sm focus:border-[#F2CA50] focus:outline-none focus:ring-1 focus:ring-[#F2CA50]"
                />
                {errors.name && (
                  <span role="alert" className="font-['Lato'] text-xs text-[#FFB4AB]">
                    {errors.name}
                  </span>
                )}
              </label>

              {/* Mobile Number */}
              <label className="flex flex-col gap-1.5">
                <span className="font-['Lato'] text-xs font-bold text-[#D0C5AF] uppercase tracking-[0.06em]">
                  Mobile Number *
                </span>
                <div className="relative flex items-center">
                  <Phone
                    className="w-4 h-4 text-[#F2CA50] absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="tel"
                    inputMode="tel"
                    maxLength={MAX_PHONE_LENGTH}
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      const filtered = e.target.value.replace(/[^0-9+\-\s]/g, '');
                      setPhone(filtered);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    required
                    placeholder="10-digit mobile number"
                    className="w-full rounded-sm bg-[#0E0E0E] border border-[#4D4635] text-[#E5E2E1] placeholder:text-[#99907C] pl-10 pr-4 py-3 text-sm tabular-nums focus:border-[#F2CA50] focus:outline-none focus:ring-1 focus:ring-[#F2CA50]"
                  />
                </div>
                {errors.phone && (
                  <span role="alert" className="font-['Lato'] text-xs text-[#FFB4AB]">
                    {errors.phone}
                  </span>
                )}
              </label>

              {/* Service Select */}
              <label className="flex flex-col gap-1.5">
                <span className="font-['Lato'] text-xs font-bold text-[#D0C5AF] uppercase tracking-[0.06em]">
                  Select Service *
                </span>
                <select
                  value={ALLOWED_SERVICES.has(selectedService) ? selectedService : ''}
                  onChange={(e) => {
                    onServiceChange(e.target.value);
                    if (errors.service) {
                      setErrors((prev) => ({ ...prev, service: undefined }));
                    }
                  }}
                  required
                  className="w-full rounded-sm bg-[#0E0E0E] border border-[#4D4635] text-[#E5E2E1] px-4 py-3 text-sm focus:border-[#F2CA50] focus:outline-none focus:ring-1 focus:ring-[#F2CA50]"
                >
                  <option value="">Choose a service...</option>
                  {BOOKING_SERVICES.map((svc) => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <span role="alert" className="font-['Lato'] text-xs text-[#FFB4AB]">
                    {errors.service}
                  </span>
                )}
              </label>

              {/* Preferred Date */}
              <label className="flex flex-col gap-1.5">
                <span className="font-['Lato'] text-xs font-bold text-[#D0C5AF] uppercase tracking-[0.06em]">
                  Preferred Date *
                </span>
                <input
                  type="date"
                  min={todayStr}
                  max={maxDateStr}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                  }}
                  required
                  className="w-full rounded-sm bg-[#0E0E0E] border border-[#4D4635] text-[#E5E2E1] px-4 py-3 text-sm tabular-nums focus:border-[#F2CA50] focus:outline-none focus:ring-1 focus:ring-[#F2CA50]"
                />
                {errors.date && (
                  <span role="alert" className="font-['Lato'] text-xs text-[#FFB4AB]">
                    {errors.date}
                  </span>
                )}
              </label>

              {/* Time Slots */}
              <div className="md:col-span-2 flex flex-col gap-2.5">
                <span className="font-['Lato'] text-xs font-bold text-[#D0C5AF] uppercase tracking-[0.06em]">
                  Preferred Time Slot *
                </span>
                <div
                  className="flex flex-wrap gap-2.5"
                  role="radiogroup"
                  aria-label="Preferred appointment time slots"
                >
                  {TIME_SLOTS.map((timeLabel) => {
                    const isSelected = slot === timeLabel;

                    return (
                      <button
                        key={timeLabel}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => {
                          setSlot(timeLabel);
                          if (errors.time) {
                            setErrors((prev) => ({ ...prev, time: undefined }));
                          }
                        }}
                        className={`px-4 py-2 rounded-full border font-['Source_Code_Pro'] text-xs sm:text-sm tabular-nums transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'border-[#F2CA50] bg-[#D4AF37] text-[#241A00] font-semibold'
                            : 'border-[#4D4635] bg-[#20201F] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50]'
                        }`}
                      >
                        {timeLabel}
                      </button>
                    );
                  })}
                </div>
                {errors.time && (
                  <span role="alert" className="font-['Lato'] text-xs text-[#FFB4AB]">
                    {errors.time}
                  </span>
                )}
              </div>

              {/* Additional Message */}
              <label className="md:col-span-2 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-['Lato'] text-xs font-bold text-[#D0C5AF] uppercase tracking-[0.06em]">
                    Additional Message (Optional)
                  </span>
                  <span className="font-['Source_Code_Pro'] text-[11px] text-[#99907C] tabular-nums">
                    {message.length}/{MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Share any hair goals, bridal date details, or stylist preferences..."
                  className="w-full rounded-sm bg-[#0E0E0E] border border-[#4D4635] text-[#E5E2E1] placeholder:text-[#99907C] px-4 py-3 text-sm focus:border-[#F2CA50] focus:outline-none focus:ring-1 focus:ring-[#F2CA50]"
                />
                {errors.message && (
                  <span role="alert" className="font-['Lato'] text-xs text-[#FFB4AB]">
                    {errors.message}
                  </span>
                )}
              </label>

              {/* Submit Bar */}
              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isCoolingDown}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-[#D4AF37] text-[#241A00] font-['Lato'] text-sm font-bold uppercase tracking-[0.06em] transition-colors duration-200 hover:bg-[#F2CA50] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50] cursor-pointer whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Confirm Appointment</span>
                </button>
                <span className="font-['Lato'] text-sm text-[#99907C]">
                  Your personal details are not stored in browser storage
                </span>
              </div>
              </form>
        </div>
      </div>

      {showConfirmedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#1C1B1B] border border-[#4CAF50]/70 text-[#E5E2E1] shadow-lg whitespace-nowrap"
        >
          <CheckCircle2 className="w-5 h-5 text-[#4CAF50] shrink-0" aria-hidden="true" />
          <span className="font-['Lato'] text-sm font-semibold">
            Appointment Confirmed
          </span>
        </div>
      )}
    </section>
  );
}
