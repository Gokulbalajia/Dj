import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, FOOTER_LINKS, LOCATIONS } from '../data/pgData';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  return (
    <footer className="border-t border-[#F4D9A0]/20 bg-[#2A1E14] text-[#F4D9A0]/85">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3.5 sm:gap-4">
              <img
                src="/images/dj-logo.png"
                alt="DJ MEN'S PG Logo"
                className="h-16 w-auto object-contain drop-shadow-[0_4px_14px_rgba(244,217,160,0.25)] sm:h-20"
              />
              <div>
                <div className="font-display text-lg font-bold text-[#FFF9F0] sm:text-xl">
                  {BUSINESS_INFO.brandName}
                </div>
                <div className="text-[11px] font-medium text-[#F4D9A0] sm:text-xs">
                  {BUSINESS_INFO.tagline}
                </div>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#F4D9A0]/70 sm:text-sm">
              Premium, clean, and affordable men&apos;s PG accommodation in Chennai with 3 times
              delicious South Indian meals, high-speed Wi-Fi, and 24/7 CCTV security.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#F4D9A0]/30 bg-[#5B4632]/60 px-4 py-2 text-xs font-semibold text-[#FFF9F0] transition hover:border-[#C8792C] hover:bg-[#C8792C] sm:py-2.5 sm:text-sm"
              >
                <Phone className="h-3.5 w-3.5 text-[#F4D9A0] sm:h-4 sm:w-4" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={buildDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8792C] px-4 py-2 text-xs font-semibold text-[#FFF9F0] transition hover:bg-[#F4D9A0] hover:text-[#3B2C1E] sm:py-2.5 sm:text-sm"
              >
                <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links (2-Column on Mobile for Compact Fit) */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wider text-[#F4D9A0] uppercase sm:text-sm">
              Quick Navigation
            </h3>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:mt-4 sm:block sm:space-y-2.5 sm:text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#F4D9A0]/80 transition hover:text-[#C8792C]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Three Locations */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-xs font-bold tracking-wider text-[#F4D9A0] uppercase sm:text-sm">
              Our Three Chennai Locations
            </h3>
            <div className="mt-3.5 space-y-2.5 sm:mt-4 sm:space-y-3">
              {LOCATIONS.map((loc) => (
                <a
                  key={loc.id}
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#F4D9A0]/15 bg-[#5B4632]/35 px-3.5 py-2.5 text-xs transition hover:border-[#C8792C] hover:bg-[#5B4632]/70 sm:px-4 sm:py-3 sm:text-sm"
                >
                  <span className="flex items-center gap-2 font-medium text-[#FFF9F0] sm:gap-2.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C8792C] sm:h-4 sm:w-4" />
                    <span>{loc.name}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F4D9A0] sm:text-xs">
                    Maps <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#F4D9A0]/70">
              Owner: <span className="font-semibold text-[#FFF9F0]">{BUSINESS_INFO.ownerName}</span>{' '}
              • Call / WhatsApp:{' '}
              <a href={BUSINESS_INFO.phoneHref} className="text-[#F4D9A0] hover:underline">
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#F4D9A0]/15 pt-6 text-center text-[11px] text-[#F4D9A0]/65 sm:mt-12 sm:flex-row sm:pt-8 sm:text-xs">
          <p>
            &copy; {BUSINESS_INFO.copyrightYear} {BUSINESS_INFO.brandName}. All rights reserved.
          </p>
          <p>Velachery • Tharamani • Barathinagar, Chennai</p>
        </div>
      </div>
    </footer>
  );
}
