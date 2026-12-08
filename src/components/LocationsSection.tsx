import { ArrowUpRight, Check, MapPin } from 'lucide-react';
import { LOCATIONS, type LocationId } from '../data/pgData';

interface LocationsSectionProps {
  onEnquireLocation: (locationId: LocationId) => void;
}

export function LocationsSection({ onEnquireLocation }: LocationsSectionProps) {
  return (
    <section id="locations" className="bg-[#FFFDF9] py-14 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Top Header + Quick Direct Google Maps Pills */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#5B4632]/15 pb-8 sm:gap-10 sm:pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#C8792C] uppercase sm:text-xs sm:tracking-[0.22em]">
              Our Three Locations
            </span>
            <h2 className="mt-2 font-luxury text-3xl leading-tight font-bold tracking-tight text-[#3B2C1E] sm:mt-3 sm:text-5xl">
              Velachery, Tharamani &amp; Barathinagar
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5B4632] sm:mt-4 sm:text-lg">
              Tap any branch below to open its exact pin directly on Google Maps, or explore
              the facilities and enquire for your preferred neighborhood.
            </p>
          </div>

          {/* Direct Google Maps Pill Selector */}
          <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
            {LOCATIONS.map((loc) => (
              <a
                key={loc.id}
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-full border border-[#5B4632]/30 bg-[#FBF6EE] px-2.5 py-2 text-[10px] font-bold tracking-wider text-[#5B4632] uppercase transition active:scale-95 hover:border-[#C8792C] hover:bg-[#5B4632] hover:text-[#F4D9A0] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-widest"
              >
                <MapPin className="hidden h-3.5 w-3.5 text-[#C8792C] sm:inline" />
                <span className="truncate">{loc.shortLabel}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Three Location Cards */}
        <div className="mt-8 grid gap-6 sm:mt-14 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {LOCATIONS.map((location) => (
            <article
              key={location.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#5B4632]/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8792C]/60 hover:shadow-2xl hover:shadow-[#3B2C1E]/10 sm:rounded-3xl"
            >
              {/* Clickable Photo -> Opens Exact Google Maps Location */}
              <a
                href={location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-48 overflow-hidden sm:h-64"
                aria-label={`Open ${location.name} on Google Maps`}
              >
                <img
                  src={location.image}
                  alt={location.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A1E14]/90 via-[#2A1E14]/20 to-transparent" />
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#FBF6EE]/95 px-3 py-1 text-[11px] font-bold text-[#3B2C1E] shadow-sm sm:top-5 sm:left-5 sm:px-3.5 sm:text-xs">
                  <MapPin className="h-3 w-3 text-[#C8792C] sm:h-3.5 sm:w-3.5" />
                  {location.shortLabel}
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6">
                  <p className="text-[10px] font-semibold tracking-widest text-[#F4D9A0] uppercase sm:text-[11px]">
                    {location.neighborhoodTag}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-[#FFF9F0] sm:mt-1 sm:text-2xl">
                    {location.name}
                  </h3>
                </div>
              </a>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <p className="text-xs leading-relaxed text-[#5B4632] sm:text-sm">
                  {location.description}
                </p>

                <ul className="mt-4 space-y-2.5 border-t border-[#5B4632]/10 pt-4 sm:mt-6 sm:space-y-3 sm:pt-5">
                  {location.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs font-medium text-[#3B2C1E] sm:gap-3 sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F4D9A0]/45 text-[#5B4632] sm:h-5 sm:w-5">
                        <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="mt-6 flex flex-col gap-2.5 pt-1 sm:mt-8 sm:gap-3 sm:pt-2">
                  <a
                    href={location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5B4632]/30 bg-[#FBF6EE] px-4 py-2.5 text-xs font-semibold text-[#3B2C1E] transition active:scale-[0.99] hover:border-[#C8792C] hover:bg-[#F4D9A0]/40 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <MapPin className="h-4 w-4 text-[#C8792C]" />
                    <span>View Location on Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onEnquireLocation(location.id)}
                    className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[#5B4632] px-4 py-2.5 text-xs font-bold text-[#F4D9A0] transition active:scale-[0.99] hover:bg-[#C8792C] hover:text-[#FFF9F0] sm:px-5 sm:py-3 sm:text-sm"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
