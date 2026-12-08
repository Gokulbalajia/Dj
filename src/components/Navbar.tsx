import { useEffect, useState } from 'react';
import { Menu, PhoneCall, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/pgData';

interface NavbarProps {
  onBookRoomClick: () => void;
}

export function Navbar({ onBookRoomClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleBookClick = () => {
    setMobileOpen(false);
    onBookRoomClick();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-[#F4D9A0]/20 bg-[#2C2015]/95 shadow-xl shadow-[#1A120B]/30 backdrop-blur-md'
          : 'border-b border-[#F4D9A0]/10 bg-[#3B2B1D]/90 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto max-w-[1440px] pl-3 pr-3 sm:pl-4 sm:pr-7 lg:pl-5 lg:pr-10">
        <div className="flex h-16 items-center justify-between gap-2 sm:h-20 lg:h-22">
          {/* Brand Logo Positioned Left */}
          <a
            href="#home"
            className="group flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3"
            aria-label="DJ MEN'S PG Home"
          >
            <img
              src="/images/dj-mark.png"
              alt="DJ MEN'S PG Logo"
              className="h-9 w-auto shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(244,217,160,0.28)] transition-transform duration-300 group-hover:scale-105 sm:h-11 lg:h-12"
            />
            <div className="flex min-w-0 flex-col">
              <span className="truncate font-display text-sm font-bold tracking-wider text-[#F4D9A0] sm:text-lg lg:text-xl">
                {BUSINESS_INFO.brandName}
              </span>
              <span className="truncate text-[9px] font-medium tracking-[0.15em] text-[#F4D9A0]/80 uppercase sm:text-[10px] sm:tracking-[0.22em]">
                Chennai Residences
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-3 lg:flex">
            <nav className="flex items-center gap-2" aria-label="Primary Navigation">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={
                    item.isCall
                      ? `Call ${BUSINESS_INFO.phoneDisplay} directly`
                      : item.label
                  }
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-colors duration-200 ${
                    item.isCall
                      ? 'border border-[#F4D9A0]/35 bg-[#5B4632]/70 text-[#F4D9A0] hover:border-[#C8792C] hover:bg-[#C8792C] hover:text-[#FFF8EE]'
                      : 'text-[#F4D9A0]/90 hover:bg-[#5B4632]/60 hover:text-[#F4D9A0]'
                  }`}
                >
                  {item.isCall && <PhoneCall className="h-4 w-4 text-[#C8792C]" />}
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={handleBookClick}
              className="ml-2 inline-flex cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#C8792C] to-[#D88939] px-6 py-2.5 text-sm font-bold tracking-wide text-[#FFF8EE] shadow-md shadow-[#1A120B]/30 transition-all duration-200 hover:-translate-y-0.5 hover:from-[#F4D9A0] hover:to-[#E8C57B] hover:text-[#3B2C1E]"
            >
              Book Rooms
            </button>
          </div>

          {/* Mobile Right Controls: Compact Book Rooms + Hamburger */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={handleBookClick}
              className="cursor-pointer rounded-full bg-[#C8792C] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#FFF8EE] shadow-sm transition active:scale-95 hover:bg-[#F4D9A0] hover:text-[#3B2C1E] sm:px-4 sm:py-2"
            >
              Book Rooms
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#F4D9A0]/25 bg-[#5B4632]/75 p-2 text-[#F4D9A0] transition active:scale-95 hover:bg-[#C8792C] hover:text-[#FFF8EE]"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Luxury Mobile Navigation Drawer */}
      <div
        className={`overflow-hidden border-t border-[#F4D9A0]/15 bg-[#2A1E13]/98 shadow-2xl backdrop-blur-lg transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          className="mx-auto flex max-w-[1440px] flex-col gap-1.5 px-4 py-4 sm:px-6"
          aria-label="Mobile Navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={handleNavClick}
              className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-semibold transition active:scale-[0.99] ${
                item.isCall
                  ? 'border border-[#F4D9A0]/25 bg-[#5B4632]/45 text-[#F4D9A0]'
                  : 'text-[#F4D9A0] hover:bg-[#5B4632]/50'
              }`}
            >
              <span className="flex items-center gap-2.5">
                {item.isCall && <PhoneCall className="h-4 w-4 text-[#C8792C]" />}
                <span>{item.label}</span>
              </span>
              {item.isCall && (
                <span className="text-xs font-medium text-[#F4D9A0]/75">
                  {BUSINESS_INFO.phoneDisplay}
                </span>
              )}
            </a>
          ))}

          <button
            type="button"
            onClick={handleBookClick}
            className="mt-2 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#C8792C] to-[#D88939] px-6 py-3.5 text-sm font-bold text-[#FFF8EE] shadow-md active:scale-[0.99]"
          >
            Book Rooms
          </button>
        </nav>
      </div>
    </header>
  );
}
