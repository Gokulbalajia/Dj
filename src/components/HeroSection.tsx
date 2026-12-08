import { ArrowRight, ArrowUpRight, MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO, LOCATIONS } from '../data/pgData';

interface HeroSectionProps {
  onBookRoomClick: () => void;
}

export function HeroSection({ onBookRoomClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#2A1E14] via-[#453424] to-[#5B4632] pt-24 pb-16 text-[#FFF9F0] sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32"
    >
      {/* Subtle Champagne Gold & Burnt Amber Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[320px] w-[520px] -translate-x-1/2 rounded-full bg-[#F4D9A0]/12 blur-3xl sm:h-[420px] sm:w-[780px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-[#C8792C]/22 blur-3xl sm:h-80 sm:w-80"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Top Tagline & Owner Direct Callout (Clean Single-Row on Mobile) */}
        <div className="mb-8 flex flex-col gap-3 border-b border-[#F4D9A0]/15 pb-5 sm:mb-10 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          <div className="inline-flex items-center justify-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-[#F4D9A0] uppercase sm:justify-start sm:text-xs sm:tracking-[0.22em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8792C] sm:h-2 sm:w-2" />
            <span>{BUSINESS_INFO.tagline}</span>
          </div>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-[#F4D9A0]/25 bg-[#3B2C1E]/60 px-4 py-2 transition hover:border-[#F4D9A0]/60 sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F4D9A0]/40 bg-[#C8792C]/25 text-[#F4D9A0] sm:h-9 sm:w-9">
              <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <div className="flex items-center gap-2 sm:block sm:text-right">
              <div className="text-[11px] font-bold tracking-widest text-[#F4D9A0]/80 uppercase">
                {BUSINESS_INFO.ownerName}
              </div>
              <span className="text-[#F4D9A0]/40 sm:hidden">•</span>
              <div className="font-display text-sm font-bold tracking-wide text-[#F4D9A0] sm:text-lg">
                {BUSINESS_INFO.phoneDisplay}
              </div>
            </div>
          </a>
        </div>

        {/* Spacious Centered Editorial Headline */}
        <div className="animate-fade-in-up mx-auto max-w-4xl text-center">
          <h1 className="font-luxury text-[2.25rem] leading-[1.12] font-bold tracking-tight text-[#FFF9F0] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.08]">
            Your Comfort.{' '}
            <span className="block text-[#F4D9A0] sm:inline">Your Space.</span>{' '}
            Your Home.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#F4D9A0]/85 sm:mt-6 sm:text-lg lg:text-xl">
            Experience premium men&apos;s PG accommodation with delicious food, modern
            facilities and affordable pricing in Chennai.
          </p>

          {/* Mobile-First Thumb-Friendly CTAs */}
          <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-3 sm:mt-10 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <button
              type="button"
              onClick={onBookRoomClick}
              className="col-span-2 inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#C8792C] px-7 py-3.5 text-sm font-bold tracking-wide text-[#FFF9F0] shadow-lg shadow-[#1A120B]/30 transition-all duration-200 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-[#D88939] sm:order-2 sm:px-8 sm:text-base"
            >
              Book Rooms
            </button>

            <a
              href="#rooms"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F4D9A0] px-4 py-3 text-xs font-bold tracking-wide text-[#3B2C1E] shadow-lg transition-all duration-200 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-[#FFF4DC] sm:order-1 sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
            >
              <span>Explore Rooms</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </a>

            <a
              href={BUSINESS_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F4D9A0]/45 bg-[#5B4632]/70 px-4 py-3 text-xs font-semibold text-[#F4D9A0] backdrop-blur-sm transition-all duration-200 active:scale-[0.98] hover:-translate-y-0.5 hover:border-[#F4D9A0] hover:bg-[#F4D9A0] hover:text-[#3B2C1E] sm:order-3 sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-base"
            >
              <Star className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
              <span>Google Reviews</span>
            </a>
          </div>
        </div>

        {/* Three Prime Chennai Locations — Direct Google Maps Links */}
        <div className="mx-auto mt-10 max-w-4xl sm:mt-16">
          <p className="text-center text-[10px] font-semibold tracking-[0.18em] text-[#F4D9A0] uppercase sm:text-xs sm:tracking-[0.22em]">
            Three Prime Chennai Locations — Tap to Open Maps
          </p>
          <div className="mt-4 grid gap-2.5 sm:mt-5 sm:grid-cols-3 sm:gap-4">
            {LOCATIONS.map((loc) => (
              <a
                key={loc.id}
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open ${loc.name} on Google Maps`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F4D9A0]/30 bg-[#3B2C1E]/75 px-4 py-3 backdrop-blur-md transition-all duration-200 active:scale-[0.99] hover:-translate-y-0.5 hover:border-[#F4D9A0] hover:bg-[#C8792C] sm:rounded-full sm:px-5 sm:py-3.5"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C8792C]/30 text-[#F4D9A0] transition group-hover:bg-[#F4D9A0] group-hover:text-[#3B2C1E]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="text-left">
                    <span className="block text-sm font-bold tracking-wide text-[#FFF9F0] uppercase">
                      {loc.shortLabel}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F4D9A0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFF9F0]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
