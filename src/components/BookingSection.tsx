import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  Phone,
  Trash2,
} from 'lucide-react';
import {
  BOOKING_SERVICES,
  SALON_CONTACT,
  TIME_SLOTS,
  type SavedBooking,
} from '../data/salonData';
import { WhatsAppIcon } from './BrandIcons';

const STORAGE_KEY = 'sagars_salon_bookings_v2';

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split('T')[0];
}

function loadSavedBookings(): SavedBooking[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistBookings(items: SavedBooking[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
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
}

export function BookingSection({
  selectedService,
  onServiceChange,
}: BookingSectionProps) {
  const todayStr = useMemo(() => getTodayIso(), []);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayStr);
  const [slot, setSlot] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>([]);
  const [confirmation, setConfirmation] = useState<SavedBooking | null>(null);
  const [showSavedList, setShowSavedList] = useState(false);

  useEffect(() => {
    setSavedBookings(loadSavedBookings());
  }, []);

  const takenSlotsForDate = useMemo(() => {
    return new Set(
      savedBookings.filter((b) => b.date === date).map((b) => b.slot)
    );
  }, [savedBookings, date]);

  useEffect(() => {
    if (slot && takenSlotsForDate.has(slot)) {
      setSlot('');
    }
  }, [date, slot, takenSlotsForDate]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(trimmedPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!selectedService) {
      nextErrors.service = 'Please select a salon service.';
    }
    if (!date) {
      nextErrors.date = 'Please select a valid upcoming date.';
    }
    if (!slot || takenSlotsForDate.has(slot)) {
      nextErrors.time = 'Please choose an available time slot.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const newBooking: SavedBooking = {
      id: `bk-${Date.now()}`,
      name: trimmedName,
      phone: trimmedPhone,
      service: selectedService,
      date,
      slot,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    const updated = [newBooking, ...savedBookings];
    setSavedBookings(updated);
    persistBookings(updated);
    setConfirmation(newBooking);
  };

  const handleCancelBooking = (id: string) => {
    const updated = savedBookings.filter((b) => b.id !== id);
    setSavedBookings(updated);
    persistBookings(updated);
    if (confirmation?.id === id) {
      setConfirmation(null);
    }
  };

  const handleBookAnother = () => {
    setConfirmation(null);
    setName('');
    setPhone('');
    setSlot('');
    setMessage('');
    setErrors({});
  };

  const buildWhatsAppUrl = (booking: SavedBooking) => {
    const lines = [
      "Hello Sagar's Unisex Salon, I would like to confirm my appointment:",
      `Name: ${booking.name}`,
      `Mobile: ${booking.phone}`,
      `Service: ${booking.service}`,
      `Date: ${booking.date}`,
      `Time: ${booking.slot}`,
    ];
    if (booking.message) lines.push(`Message: ${booking.message}`);
    return `https://wa.me/${SALON_CONTACT.phoneDigits}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <section
      id="booking"
      className="py-16 md:py-24 bg-[#0E0E0E] border-b border-[#4D4635]/50"
    >
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="bg-[#1C1B1B] border border-[#F2CA50]/40 rounded-lg p-6 md:p-10 flex flex-col gap-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <p className="font-['Lato'] text-xs font-bold uppercase tracking-[0.12em] text-[#F2CA50]">
              Reserve Your Visit
            </p>
            <h2 className="font-['Cormorant'] font-semibold text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-[#E5E2E1]">
              Book Your Appointment
            </h2>
            <p className="font-['Lato'] text-sm leading-[1.6] text-[#D0C5AF] mt-1">
              Select your preferred service, date, and available time slot. Booked
              slots are locked automatically to prevent double bookings.
            </p>
          </div>

          {!confirmation ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Customer Name */}
              <label className="flex flex-col gap-1.5">
                <span className="font-['Lato'] text-xs font-bold text-[#D0C5AF] uppercase tracking-[0.06em]">
                  Customer Name *
                </span>
                <input
                  type="text"
                  value={name}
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
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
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
                  value={selectedService}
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
                  aria-label="Available appointment slots"
                >
                  {TIME_SLOTS.map((timeLabel) => {
                    const isTaken = takenSlotsForDate.has(timeLabel);
                    const isSelected = slot === timeLabel && !isTaken;

                    return (
                      <button
                        key={timeLabel}
                        type="button"
                        disabled={isTaken}
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => {
                          setSlot(timeLabel);
                          if (errors.time) {
                            setErrors((prev) => ({ ...prev, time: undefined }));
                          }
                        }}
                        className={`px-4 py-2 rounded-full border font-['Source_Code_Pro'] text-xs sm:text-sm tabular-nums transition-colors duration-200 whitespace-nowrap ${
                          isTaken
                            ? 'border-[#4D4635]/40 bg-[#0E0E0E] text-[#99907C] line-through opacity-50 cursor-not-allowed'
                            : isSelected
                            ? 'border-[#F2CA50] bg-[#D4AF37] text-[#241A00] font-semibold cursor-pointer'
                            : 'border-[#4D4635] bg-[#20201F] text-[#E5E2E1] hover:border-[#F2CA50] hover:text-[#F2CA50] cursor-pointer'
                        }`}
                      >
                        {timeLabel}
                        {isTaken ? ' (Booked)' : ''}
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
                <span className="font-['Lato'] text-xs font-bold text-[#D0C5AF] uppercase tracking-[0.06em]">
                  Additional Message (Optional)
                </span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share any hair goals, bridal date details, or stylist preferences..."
                  className="w-full rounded-sm bg-[#0E0E0E] border border-[#4D4635] text-[#E5E2E1] placeholder:text-[#99907C] px-4 py-3 text-sm focus:border-[#F2CA50] focus:outline-none focus:ring-1 focus:ring-[#F2CA50]"
                />
              </label>

              {/* Submit Bar */}
              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-[#D4AF37] text-[#241A00] font-['Lato'] text-sm font-bold uppercase tracking-[0.06em] transition-colors duration-200 hover:bg-[#F2CA50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50] cursor-pointer whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Confirm Appointment</span>
                </button>
                <span className="font-['Lato'] text-sm text-[#99907C]">
                  Instant confirmation &amp; direct WhatsApp summary
                </span>
              </div>
            </form>
          ) : (
            <div className="rounded-md bg-[#20201F] border border-[#4CAF50]/60 p-6 flex flex-col gap-5">
              <div className="flex items-start gap-4">
                <BadgeCheck
                  className="w-8 h-8 text-[#4CAF50] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-['Lato'] text-lg font-bold text-[#E5E2E1]">
                    Appointment Request Recorded
                  </h3>
                  <p className="font-['Lato'] text-sm text-[#D0C5AF] mt-1 leading-[1.6]">
                    {confirmation.name} — {confirmation.service} on{' '}
                    <span className="font-['Source_Code_Pro'] tabular-nums">
                      {confirmation.date}
                    </span>{' '}
                    at{' '}
                    <span className="font-['Source_Code_Pro'] tabular-nums">
                      {confirmation.slot}
                    </span>
                    . Click below to confirm directly via WhatsApp.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(confirmation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-[#D4AF37] text-[#241A00] font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] hover:bg-[#F2CA50] transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Confirm via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleBookAnother}
                  className="px-6 py-3 rounded-sm border border-[#4D4635] text-[#E5E2E1] font-['Lato'] text-xs font-bold uppercase tracking-[0.06em] hover:border-[#F2CA50] hover:text-[#F2CA50] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Another Slot
                </button>
              </div>
            </div>
          )}

          {/* Saved Appointments Drawer Toggle */}
          {savedBookings.length > 0 && (
            <div className="border-t border-[#4D4635]/60 pt-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setShowSavedList((prev) => !prev)}
                className="self-start inline-flex items-center gap-2 text-xs font-['Lato'] font-bold uppercase tracking-[0.06em] text-[#F2CA50] hover:underline cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>
                  {showSavedList
                    ? 'Hide Saved Appointments'
                    : `View Saved Appointments (${savedBookings.length})`}
                </span>
              </button>

              {showSavedList && (
                <div className="flex flex-col divide-y divide-[#4D4635]/50 border border-[#4D4635]/70 rounded-md bg-[#0E0E0E]">
                  {savedBookings.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <p className="font-['Lato'] text-sm font-bold text-[#E5E2E1] truncate">
                          {item.service} · {item.name}
                        </p>
                        <p className="font-['Source_Code_Pro'] text-xs text-[#D0C5AF] tabular-nums">
                          {item.date} · {item.slot} · {item.phone}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCancelBooking(item.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#4D4635] text-xs font-['Lato'] text-[#FFB4AB] hover:border-[#FFB4AB] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Release Slot</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
