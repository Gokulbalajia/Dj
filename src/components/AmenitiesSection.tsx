import {
  Bike,
  Droplets,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  WashingMachine,
  Wifi,
} from 'lucide-react';
import { AMENITIES, type AmenityItem } from '../data/pgData';

function renderAmenityIcon(iconName: AmenityItem['iconName']) {
  const iconProps = { className: 'h-5 w-5 sm:h-6 sm:w-6' };
  switch (iconName) {
    case 'UtensilsCrossed':
      return <UtensilsCrossed {...iconProps} />;
    case 'Wifi':
      return <Wifi {...iconProps} />;
    case 'WashingMachine':
      return <WashingMachine {...iconProps} />;
    case 'Bike':
      return <Bike {...iconProps} />;
    case 'ShieldCheck':
      return <ShieldCheck {...iconProps} />;
    case 'Droplets':
      return <Droplets {...iconProps} />;
    case 'Sparkles':
      return <Sparkles {...iconProps} />;
  }
}

export function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="bg-gradient-to-b from-[#3B2C1E] to-[#5B4632] py-14 text-[#FFF9F0] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#F4D9A0] uppercase sm:text-xs sm:tracking-[0.22em]">
            Amenities &amp; Facilities
          </span>
          <h2 className="mt-2 font-luxury text-3xl leading-tight font-bold tracking-tight text-[#FFF9F0] sm:mt-3 sm:text-5xl">
            Everything Included for Effortless Living
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#F4D9A0]/80 sm:mt-4 sm:text-lg">
            From daily home-style South Indian meals to high-speed Wi-Fi and 24/7 CCTV protection,
            every detail is cared for.
          </p>
        </div>

        {/* 1 Featured Full-Width Card + Balanced 2-Column Grid on Mobile */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-7 lg:grid-cols-3 xl:grid-cols-4">
          {AMENITIES.map((amenity, index) => (
            <div
              key={amenity.id}
              className={`group flex flex-col rounded-2xl border border-[#F4D9A0]/15 bg-[#2A1E14]/60 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F4D9A0]/50 hover:bg-[#2A1E14]/85 sm:rounded-3xl sm:p-7 ${
                index === 0 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C8792C] text-[#FFF9F0] shadow-lg shadow-[#1A120B]/30 transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#F4D9A0] group-hover:text-[#3B2C1E] sm:h-13 sm:w-13 sm:rounded-2xl">
                  {renderAmenityIcon(amenity.iconName)}
                </div>
                <span
                  className={`rounded-full border border-[#F4D9A0]/25 bg-[#5B4632]/60 px-2.5 py-0.5 text-[10px] font-semibold text-[#F4D9A0] sm:px-3 sm:py-1 sm:text-[11px] ${
                    index === 0 ? 'inline-block' : 'hidden sm:inline-block'
                  }`}
                >
                  {amenity.highlight}
                </span>
              </div>

              <h3 className="mt-3.5 font-display text-sm leading-snug font-bold text-[#FFF9F0] sm:mt-5 sm:text-lg">
                {amenity.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F4D9A0]/80 sm:mt-2 sm:text-sm">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
