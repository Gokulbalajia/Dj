import { type FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  LOCATIONS,
  ROOM_PLANS,
  type FoodPreferenceOption,
  type LocationId,
  type RoomTypeOption,
} from '../data/pgData';
import { saveEnquiryToSupabase } from '../lib/supabase';
import {
  buildDirectWhatsAppUrl,
  buildWhatsAppEnquiryUrl,
  type EnquiryPayload,
} from '../utils/whatsapp';

interface ContactEnquirySectionProps {
  preferredLocation: LocationId;
  roomType: RoomTypeOption;
  foodPreference: FoodPreferenceOption;
  onLocationChange: (location: LocationId) => void;
  onRoomTypeChange: (roomType: RoomTypeOption) => void;
  onFoodPreferenceChange: (foodPreference: FoodPreferenceOption) => void;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  expectedJoiningDate?: string;
}

const TODAY_ISO = new Date().toISOString().split('T')[0];

export function ContactEnquirySection({
  preferredLocation,
  roomType,
  foodPreference,
  onLocationChange,
  onRoomTypeChange,
  onFoodPreferenceChange,
}: ContactEnquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [expectedJoiningDate, setExpectedJoiningDate] = useState('');
  const [additionalMessage, setAdditionalMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<EnquiryPayload | null>(null);

  const handleRoomTypeChange = (nextRoom: RoomTypeOption) => {
    onRoomTypeChange(nextRoom);
    if (nextRoom.startsWith('Without Food')) {
      onFoodPreferenceChange('Without Food');
    } else {
      onFoodPreferenceChange('With South Indian Food (3 Times)');
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = mobileNumber.replace(/\D/g, '');
    const normalizedTenDigits =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly.length === 11 && digitsOnly.startsWith('0')
          ? digitsOnly.slice(1)
          : digitsOnly;

    if (!/^[6-9]\d{9}$/.test(normalizedTenDigits)) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!expectedJoiningDate) {
      nextErrors.expectedJoiningDate = 'Please select your expected joining date.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const payload: EnquiryPayload = {
      fullName: fullName.trim(),
      mobileNumber: mobileNumber.trim(),
      preferredLocation,
      roomType,
      foodPreference,
      expectedJoiningDate,
      additionalMessage: additionalMessage.trim(),
    };

    await saveEnquiryToSupabase(payload);

    const whatsappUrl = buildWhatsAppEnquiryUrl(payload);
    setSubmittedWhatsAppUrl(whatsappUrl);
    setSubmittedSummary(payload);
    setIsSubmitting(false);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-[#FBF6EE] to-[#FFFDF9] py-14 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#C8792C] uppercase sm:text-xs sm:tracking-[0.22em]">
            Booking Enquiry &amp; Contact Us
          </span>
          <h2 className="mt-2 font-luxury text-3xl leading-tight font-bold tracking-tight text-[#3B2C1E] sm:mt-3 sm:text-5xl">
            Enquire About Room Availability
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B4632] sm:mt-4 sm:text-lg">
            Fill out the room enquiry form below to send your details directly on WhatsApp, or
            call {BUSINESS_INFO.ownerName} for immediate assistance.
          </p>
        </div>

        <div className="mt-8 grid gap-7 sm:mt-14 sm:gap-10 lg:grid-cols-12 lg:items-start">
          {/* Room Booking / Enquiry Form First on Mobile for High Conversion, Right on Desktop */}
          <div
            id="enquiry"
            className="scroll-mt-20 rounded-2xl border border-[#5B4632]/15 bg-white p-5 shadow-xl shadow-[#3B2C1E]/5 sm:rounded-3xl sm:p-8 lg:order-2 lg:col-span-7"
          >
            <div className="border-b border-[#5B4632]/10 pb-4 sm:pb-5">
              <h3 className="font-display text-xl font-extrabold text-[#3B2C1E] sm:text-2xl">
                Room Enquiry Form
              </h3>
              <p className="mt-1 text-xs text-[#5B4632] sm:text-sm">
                Submit your preferences to start a WhatsApp enquiry with {BUSINESS_INFO.ownerName}.
                Rooms are allotted after owner confirmation.
              </p>
            </div>

            {submittedWhatsAppUrl && submittedSummary && (
              <div
                className="mt-5 rounded-2xl border border-[#C8792C]/40 bg-[#FBF6EE] p-4 text-[#3B2C1E] sm:mt-6 sm:p-5"
                role="status"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C8792C] sm:h-6 sm:w-6" />
                  <div className="flex-1">
                    <h4 className="font-display text-sm font-bold text-[#3B2C1E] sm:text-base">
                      Enquiry Ready on WhatsApp!
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#5B4632] sm:text-sm">
                      Thank you, <strong>{submittedSummary.fullName}</strong>. Your enquiry for{' '}
                      <strong>{submittedSummary.roomType}</strong> at{' '}
                      <strong>{submittedSummary.preferredLocation}</strong> has been formatted for{' '}
                      {BUSINESS_INFO.ownerName} ({BUSINESS_INFO.phoneDisplay}).
                    </p>
                    <p className="mt-2 text-[11px] font-medium text-[#5B4632] sm:text-xs">
                      Please note: This is an enquiry only and does not confirm a booking until{' '}
                      {BUSINESS_INFO.ownerName} confirms room availability on WhatsApp or call.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <a
                        href={submittedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#C8792C] px-4 py-2 text-xs font-bold text-[#FFF9F0] shadow-sm transition hover:bg-[#5B4632] sm:px-5 sm:text-sm"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Open WhatsApp Enquiry
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="enquiry-full-name"
                    className="block text-xs font-semibold text-[#3B2C1E] sm:text-sm"
                  >
                    Full Name <span className="text-[#C8792C]">*</span>
                  </label>
                  <input
                    id="enquiry-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className={`mt-1.5 w-full rounded-xl border bg-[#FBF6EE]/60 px-3.5 py-3 text-base text-[#3B2C1E] transition outline-none focus:bg-white focus:ring-2 sm:px-4 sm:text-sm ${
                      errors.fullName
                        ? 'border-[#C8792C] focus:border-[#C8792C] focus:ring-[#C8792C]/25'
                        : 'border-[#5B4632]/25 focus:border-[#C8792C] focus:ring-[#F4D9A0]/60'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-[#C8792C]">{errors.fullName}</p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="enquiry-mobile"
                    className="block text-xs font-semibold text-[#3B2C1E] sm:text-sm"
                  >
                    Mobile Number <span className="text-[#C8792C]">*</span>
                  </label>
                  <input
                    id="enquiry-mobile"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={mobileNumber}
                    onChange={(e) => {
                      setMobileNumber(e.target.value);
                      if (errors.mobileNumber)
                        setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
                    }}
                    placeholder="e.g. 9876543210"
                    className={`mt-1.5 w-full rounded-xl border bg-[#FBF6EE]/60 px-3.5 py-3 text-base text-[#3B2C1E] transition outline-none focus:bg-white focus:ring-2 sm:px-4 sm:text-sm ${
                      errors.mobileNumber
                        ? 'border-[#C8792C] focus:border-[#C8792C] focus:ring-[#C8792C]/25'
                        : 'border-[#5B4632]/25 focus:border-[#C8792C] focus:ring-[#F4D9A0]/60'
                    }`}
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1 text-xs font-medium text-[#C8792C]">
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                {/* Preferred Location */}
                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block text-xs font-semibold text-[#3B2C1E] sm:text-sm"
                  >
                    Preferred Location <span className="text-[#C8792C]">*</span>
                  </label>
                  <select
                    id="enquiry-location"
                    value={preferredLocation}
                    onChange={(e) => onLocationChange(e.target.value as LocationId)}
                    className="mt-1.5 w-full rounded-xl border border-[#5B4632]/25 bg-[#FBF6EE]/60 px-3.5 py-3 text-base text-[#3B2C1E] transition outline-none focus:border-[#C8792C] focus:bg-white focus:ring-2 focus:ring-[#F4D9A0]/60 sm:px-4 sm:text-sm"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.shortLabel}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Room Type */}
                <div>
                  <label
                    htmlFor="enquiry-room-type"
                    className="block text-xs font-semibold text-[#3B2C1E] sm:text-sm"
                  >
                    Room Type <span className="text-[#C8792C]">*</span>
                  </label>
                  <select
                    id="enquiry-room-type"
                    value={roomType}
                    onChange={(e) => handleRoomTypeChange(e.target.value as RoomTypeOption)}
                    className="mt-1.5 w-full rounded-xl border border-[#5B4632]/25 bg-[#FBF6EE]/60 px-3.5 py-3 text-base text-[#3B2C1E] transition outline-none focus:border-[#C8792C] focus:bg-white focus:ring-2 focus:ring-[#F4D9A0]/60 sm:px-4 sm:text-sm"
                  >
                    {ROOM_PLANS.map((plan) => (
                      <option key={plan.id} value={plan.optionValue}>
                        {plan.optionValue}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                {/* Food Preference */}
                <div>
                  <label
                    htmlFor="enquiry-food"
                    className="block text-xs font-semibold text-[#3B2C1E] sm:text-sm"
                  >
                    Food Preference <span className="text-[#C8792C]">*</span>
                  </label>
                  <select
                    id="enquiry-food"
                    value={foodPreference}
                    onChange={(e) => onFoodPreferenceChange(e.target.value as FoodPreferenceOption)}
                    className="mt-1.5 w-full rounded-xl border border-[#5B4632]/25 bg-[#FBF6EE]/60 px-3.5 py-3 text-base text-[#3B2C1E] transition outline-none focus:border-[#C8792C] focus:bg-white focus:ring-2 focus:ring-[#F4D9A0]/60 sm:px-4 sm:text-sm"
                  >
                    <option value="With South Indian Food (3 Times)">
                      With South Indian Food (3 Times)
                    </option>
                    <option value="Without Food">Without Food</option>
                  </select>
                </div>

                {/* Expected Joining Date */}
                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="block text-xs font-semibold text-[#3B2C1E] sm:text-sm"
                  >
                    Expected Joining Date <span className="text-[#C8792C]">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="enquiry-date"
                      type="date"
                      min={TODAY_ISO}
                      required
                      value={expectedJoiningDate}
                      onChange={(e) => {
                        setExpectedJoiningDate(e.target.value);
                        if (errors.expectedJoiningDate)
                          setErrors((prev) => ({ ...prev, expectedJoiningDate: undefined }));
                      }}
                      className={`w-full rounded-xl border bg-[#FBF6EE]/60 px-3.5 py-3 text-base text-[#3B2C1E] transition outline-none focus:bg-white focus:ring-2 sm:px-4 sm:text-sm ${
                        errors.expectedJoiningDate
                          ? 'border-[#C8792C] focus:border-[#C8792C] focus:ring-[#C8792C]/25'
                          : 'border-[#5B4632]/25 focus:border-[#C8792C] focus:ring-[#F4D9A0]/60'
                      }`}
                    />
                    <Calendar className="pointer-events-none absolute top-3.5 right-3.5 hidden h-4 w-4 text-[#5B4632]" />
                  </div>
                  {errors.expectedJoiningDate && (
                    <p className="mt-1 text-xs font-medium text-[#C8792C]">
                      {errors.expectedJoiningDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Additional Message */}
              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-semibold text-[#3B2C1E] sm:text-sm"
                >
                  Additional Message <span className="text-xs font-normal text-[#5B4632]/80">(Optional)</span>
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={additionalMessage}
                  onChange={(e) => setAdditionalMessage(e.target.value)}
                  placeholder="Share any questions about bike parking, room visit timing, or check-in..."
                  className="mt-1.5 w-full rounded-xl border border-[#5B4632]/25 bg-[#FBF6EE]/60 px-3.5 py-3 text-base text-[#3B2C1E] transition outline-none focus:border-[#C8792C] focus:bg-white focus:ring-2 focus:ring-[#F4D9A0]/60 sm:px-4 sm:text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C8792C] to-[#D88939] px-6 py-3.5 text-sm font-extrabold text-[#FFF9F0] shadow-lg shadow-[#3B2C1E]/20 transition-all duration-200 active:scale-[0.99] hover:-translate-y-0.5 hover:from-[#5B4632] hover:to-[#3B2C1E] hover:text-[#F4D9A0] disabled:cursor-not-allowed disabled:opacity-60 sm:py-4 sm:text-base"
              >
                <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>{isSubmitting ? 'Preparing WhatsApp Enquiry...' : 'Send Room Enquiry on WhatsApp'}</span>
              </button>

              <p className="text-center text-[11px] text-[#5B4632] sm:text-xs">
                Submits directly via WhatsApp to {BUSINESS_INFO.phoneDisplay}. Advance is
                ₹3,000 &amp; EB bill is ₹13/unit (separate).
              </p>
            </form>
          </div>

          {/* Business & Contact Details Card */}
          <div className="space-y-5 sm:space-y-6 lg:order-1 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-[#3B2C1E] p-6 text-[#FFF9F0] shadow-xl sm:rounded-3xl sm:p-8">
              <span className="inline-block rounded-full border border-[#F4D9A0]/30 bg-[#5B4632] px-3 py-1 text-[11px] font-bold tracking-wider text-[#F4D9A0] uppercase sm:px-3.5 sm:text-xs">
                Direct Contact
              </span>

              <h3 className="mt-3 font-display text-xl font-extrabold text-[#FFF9F0] sm:mt-4 sm:text-2xl">
                {BUSINESS_INFO.brandName}
              </h3>
              <p className="mt-1 text-xs text-[#F4D9A0] sm:text-sm">{BUSINESS_INFO.tagline}</p>

              <dl className="mt-5 space-y-3.5 border-t border-[#F4D9A0]/15 pt-5 text-sm sm:mt-6 sm:space-y-4 sm:pt-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5B4632] text-[#F4D9A0] sm:h-10 sm:w-10">
                    <User className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-[#F4D9A0]/70 uppercase">
                      Owner
                    </dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#FFF9F0] sm:text-base">
                      {BUSINESS_INFO.ownerName}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5B4632] text-[#F4D9A0] sm:h-10 sm:w-10">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-[#F4D9A0]/70 uppercase">
                      Call / WhatsApp
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-sm font-bold text-[#FFF9F0] transition hover:text-[#F4D9A0] sm:text-base"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5B4632] text-[#F4D9A0] sm:h-10 sm:w-10">
                    <Building2 className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-[#F4D9A0]/70 uppercase">
                      Locations
                    </dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-[#F4D9A0]/90 sm:text-sm">
                      {BUSINESS_INFO.locationsSummary}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Direct Call & WhatsApp Side-by-Side Buttons */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F4D9A0] px-3 py-2.5 text-xs font-bold text-[#3B2C1E] shadow-md transition active:scale-95 hover:bg-[#FFF4DC] sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
                >
                  <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>Call Now</span>
                </a>

                <a
                  href={buildDirectWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#C8792C] px-3 py-2.5 text-xs font-bold text-[#FFF9F0] shadow-md transition active:scale-95 hover:bg-[#D88939] sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
                >
                  <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick Google Maps Links Card */}
            <div className="rounded-2xl border border-[#5B4632]/15 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6">
              <h4 className="font-display text-base font-bold text-[#3B2C1E] sm:text-lg">
                Google Maps Branch Links
              </h4>
              <p className="mt-1 text-xs text-[#5B4632]">
                Tap any branch for exact Google Maps directions.
              </p>
              <div className="mt-3.5 space-y-2 sm:mt-4 sm:space-y-2.5">
                {LOCATIONS.map((loc) => (
                  <a
                    key={loc.id}
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-[#5B4632]/15 bg-[#FBF6EE] px-3.5 py-2.5 text-xs font-semibold text-[#3B2C1E] transition hover:border-[#C8792C] hover:bg-[#F4D9A0]/35 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm"
                  >
                    <span className="flex items-center gap-2 sm:gap-2.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C8792C] sm:h-4 sm:w-4" />
                      <span>{loc.name}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#5B4632] transition group-hover:text-[#C8792C] sm:h-4 sm:w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
