import { CheckCircle2, Home, MapPin, Shield, Utensils, Wallet } from 'lucide-react';
import { BUSINESS_INFO } from '../data/pgData';

const ABOUT_HIGHLIGHTS = [
  {
    icon: Home,
    title: 'Comfortable Accommodation',
    description:
      'Clean, spacious furnished rooms with quality beds, individual wardrobes, and peaceful study or work corners.',
  },
  {
    icon: Wallet,
    title: 'Affordable Monthly Pricing',
    description:
      'Clear monthly plans from ₹4,500 (without food) and ₹6,000 (with 3-times meals) with zero hidden surprises.',
  },
  {
    icon: Utensils,
    title: 'Delicious South Indian Food',
    description:
      'Fresh, home-style South Indian breakfast, lunch, and dinner prepared daily in our clean dining kitchen.',
  },
  {
    icon: Shield,
    title: 'Safe & Secure Environment',
    description:
      '24/7 CCTV surveillance across common corridors and entrances, plus safe covered two-wheeler parking.',
  },
  {
    icon: MapPin,
    title: 'Convenient Chennai Locations',
    description:
      'Well-connected branches in Velachery, Tharamani, and Barathinagar near IT parks, colleges, and transit.',
  },
  {
    icon: CheckCircle2,
    title: 'Students & Professionals',
    description:
      'Calm, disciplined living environment tailored for college students and working men across South Chennai.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-[#FBF6EE] py-14 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="grid items-center gap-8 sm:gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Left Editorial Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#5B4632]/15 shadow-xl shadow-[#3B2C1E]/15 sm:rounded-3xl sm:shadow-2xl">
              <img
                src="/images/room-3sharing-ac.jpg"
                alt="Spacious and modern AC bedroom at DJ MEN'S PG Chennai"
                className="h-64 w-full object-cover sm:h-[440px] lg:h-[520px]"
              />
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#5B4632]/15 bg-[#FFFDF9] px-4 py-3 shadow-sm sm:mt-6 sm:px-6 sm:py-4">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-[#C8792C] uppercase sm:text-xs">
                  Managed with Care
                </p>
                <p className="mt-0.5 font-display text-sm font-bold text-[#3B2C1E] sm:text-base">
                  {BUSINESS_INFO.brandName} • {BUSINESS_INFO.ownerName}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#5B4632] px-3 py-1 text-[11px] font-bold text-[#F4D9A0] sm:px-4 sm:py-1.5 sm:text-xs">
                3 Branches
              </span>
            </div>
          </div>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-7">
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#C8792C] uppercase sm:text-xs sm:tracking-[0.22em]">
              About {BUSINESS_INFO.brandName}
            </span>
            <h2 className="mt-2.5 font-luxury text-3xl leading-tight font-bold tracking-tight text-[#3B2C1E] sm:mt-4 sm:text-5xl lg:leading-[1.12]">
              A Refined Home Away From Home in Chennai
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5B4632] sm:mt-6 sm:text-lg">
              <strong className="font-semibold text-[#3B2C1E]">{BUSINESS_INFO.brandName}</strong>{' '}
              is built to offer men a calm, hygienic, and genuinely comfortable living
              experience — combining hotel-grade cleanliness with warm, homely South Indian
              dining and transparent monthly pricing.
            </p>

            {/* Hairline Grid */}
            <div className="mt-8 grid gap-x-8 gap-y-5 border-t border-[#5B4632]/15 pt-7 sm:mt-12 sm:grid-cols-2 sm:gap-y-8 sm:pt-10">
              {ABOUT_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B4632] text-[#F4D9A0] sm:h-11 sm:w-11 sm:rounded-2xl">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#3B2C1E] sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5B4632]/90 sm:mt-1.5 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
