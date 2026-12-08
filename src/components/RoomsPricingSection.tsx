import { ArrowRight, Check, Info, Snowflake, Utensils, Wind, Zap } from 'lucide-react';
import { ADDITIONAL_CHARGES, ROOM_PLANS, type RoomPlan } from '../data/pgData';

interface RoomsPricingSectionProps {
  onBookRoomPlan: (room: RoomPlan) => void;
}

export function RoomsPricingSection({ onBookRoomPlan }: RoomsPricingSectionProps) {
  return (
    <section
      id="rooms"
      className="relative overflow-hidden bg-[#FBF6EE] py-14 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#C8792C] uppercase sm:text-xs sm:tracking-[0.22em]">
            Rooms &amp; Monthly Pricing
          </span>
          <h2 className="mt-2 font-luxury text-3xl leading-tight font-bold tracking-tight text-[#3B2C1E] sm:mt-3 sm:text-5xl">
            Simple, Transparent Room Tariff
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B4632] sm:mt-4 sm:text-lg">
            Compare all 5 monthly plans at a glance — including food options, advance, and EB
            charges with zero hidden fees.
          </p>
        </div>

        {/* At-a-Glance Instant Price Summary Board (Compact & Scannable on Mobile) */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#5B4632]/20 bg-[#3B2C1E] text-[#FFF9F0] shadow-2xl shadow-[#2A1E14]/20 sm:mt-14 sm:rounded-3xl">
          <div className="grid lg:grid-cols-12">
            {/* Left: All 5 Monthly Plans Clearly Listed */}
            <div className="p-5 sm:p-10 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4D9A0]/15 pb-4 sm:pb-5">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#F4D9A0] uppercase sm:text-xs">
                    Monthly Rent Tariff
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-[#FFF9F0] sm:mt-1 sm:text-2xl">
                    All Room Options &amp; Rates
                  </h3>
                </div>
                <span className="rounded-full border border-[#F4D9A0]/35 bg-[#5B4632]/70 px-3 py-1 text-[10px] font-semibold text-[#F4D9A0] sm:px-4 sm:py-1.5 sm:text-xs">
                  Monthly • Chennai
                </span>
              </div>

              <div className="mt-2 divide-y divide-[#F4D9A0]/15 sm:mt-4">
                {ROOM_PLANS.map((room) => (
                  <div
                    key={room.id}
                    className="flex items-center justify-between gap-3 py-3.5 sm:py-5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#5B4632] text-[#F4D9A0] sm:h-10 sm:w-10">
                        {room.isAC ? (
                          <Snowflake className="h-4 w-4 sm:h-5 sm:w-5" />
                        ) : (
                          <Wind className="h-4 w-4 sm:h-5 sm:w-5" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate font-display text-sm font-bold text-[#FFF9F0] sm:text-xl">
                          {room.name}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#F4D9A0]/80 sm:text-xs">
                          <span>
                            {room.includesFood ? '3 Times South Indian Meals' : 'Room Only (No Food)'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5 sm:gap-5">
                      <div className="text-right">
                        <span className="font-display text-lg font-extrabold text-[#F4D9A0] sm:text-3xl">
                          {room.price}
                        </span>
                        <span className="block text-[10px] font-medium text-[#F4D9A0]/70 sm:inline sm:ml-1 sm:text-xs">
                          / Month
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onBookRoomPlan(room)}
                        className="cursor-pointer rounded-full bg-[#C8792C] px-3.5 py-1.5 text-[11px] font-bold text-[#FFF9F0] transition active:scale-95 hover:bg-[#F4D9A0] hover:text-[#3B2C1E] sm:px-5 sm:py-2 sm:text-sm"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Additional Charges (2-Col Side-by-Side on Mobile!) */}
            <div className="flex flex-col justify-between border-t border-[#F4D9A0]/15 bg-[#2A1E14] p-5 sm:p-10 lg:col-span-4 lg:border-t-0 lg:border-l">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.2em] text-[#F4D9A0] uppercase sm:text-xs">
                  <Info className="h-3.5 w-3.5 text-[#C8792C] sm:h-4 sm:w-4" />
                  Additional Charges
                </div>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#FFF9F0] sm:mt-2 sm:text-xl">
                  Same Across All Branches
                </h3>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-7 sm:grid-cols-1 sm:gap-4">
                  {ADDITIONAL_CHARGES.map((charge, idx) => (
                    <div
                      key={charge.label}
                      className="rounded-2xl border border-[#F4D9A0]/25 bg-[#5B4632]/40 p-3.5 sm:p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold tracking-widest text-[#F4D9A0] uppercase sm:text-xs">
                          {charge.label}
                        </span>
                        {idx === 1 && <Zap className="h-3.5 w-3.5 text-[#C8792C] sm:h-4 sm:w-4" />}
                      </div>
                      <div className="mt-1 font-display text-xl font-extrabold text-[#FFF9F0] sm:mt-1.5 sm:text-3xl">
                        {charge.value}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#F4D9A0]/75 sm:mt-1 sm:text-xs">
                        {charge.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#F4D9A0]/15 bg-[#3B2C1E]/60 p-3.5 text-[11px] leading-relaxed text-[#F4D9A0]/80 sm:mt-8 sm:rounded-2xl sm:p-4 sm:text-xs">
                Plans with food include 3 times South Indian meals, free Wi-Fi, washing machine,
                RO water, housekeeping, bike parking &amp; 24/7 CCTV.
              </div>
            </div>
          </div>
        </div>

        {/* Visual Room Showcase Cards */}
        <div className="mt-10 grid gap-6 sm:mt-16 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {ROOM_PLANS.map((room) => (
            <article
              key={room.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1.5 sm:rounded-3xl ${
                room.featured
                  ? 'border-[#C8792C]/70 shadow-xl shadow-[#C8792C]/10'
                  : 'border-[#5B4632]/15 shadow-sm hover:border-[#C8792C]/60 hover:shadow-2xl hover:shadow-[#3B2C1E]/10'
              }`}
            >
              {/* Room Photo */}
              <div className="relative h-44 overflow-hidden sm:h-56">
                <img
                  src={room.image}
                  alt={`${room.name} room at DJ MEN'S PG`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A1E14]/90 via-[#2A1E14]/20 to-transparent" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 sm:top-4 sm:left-4 sm:right-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#3B2C1E]/90 px-3 py-1 text-[11px] font-bold text-[#F4D9A0] backdrop-blur-sm sm:gap-1.5 sm:px-3.5 sm:text-xs">
                    {room.isAC ? (
                      <Snowflake className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    ) : (
                      <Wind className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    )}
                    {room.sharingBadge}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold sm:px-3 sm:text-[11px] ${
                      room.includesFood
                        ? 'bg-[#C8792C] text-[#FFF9F0]'
                        : 'bg-[#5B4632]/90 text-[#F4D9A0]'
                    }`}
                  >
                    <Utensils className="h-3 w-3" />
                    {room.includesFood ? 'With Food' : 'Without Food'}
                  </span>
                </div>

                <div className="absolute bottom-3.5 left-4 right-4 flex items-baseline justify-between gap-2 sm:bottom-4 sm:left-6 sm:right-6">
                  <h3 className="font-display text-xl font-bold text-[#FFF9F0] sm:text-2xl">
                    {room.name}
                  </h3>
                  <div className="text-right">
                    <span className="font-display text-xl font-extrabold text-[#F4D9A0] sm:text-2xl">
                      {room.price}
                    </span>
                    <span className="ml-1 text-[11px] text-[#F4D9A0]/85 sm:text-xs">
                      {room.period}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <p className="text-xs leading-relaxed text-[#5B4632] sm:text-sm">
                  {room.description}
                </p>

                <ul className="mt-4 flex-1 space-y-2 border-t border-[#5B4632]/10 pt-4 sm:mt-6 sm:space-y-3 sm:pt-5">
                  {room.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs text-[#3B2C1E] sm:gap-3 sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F4D9A0]/45 text-[#5B4632] sm:h-5 sm:w-5">
                        <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between rounded-xl bg-[#FBF6EE] px-3.5 py-2 text-[11px] font-semibold text-[#5B4632] sm:mt-6 sm:px-4 sm:py-2.5 sm:text-xs">
                  <span>Advance: ₹3,000</span>
                  <span>•</span>
                  <span>EB: ₹13 / Unit</span>
                </div>

                <button
                  type="button"
                  onClick={() => onBookRoomPlan(room)}
                  className={`mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold transition-all duration-200 active:scale-[0.99] sm:mt-5 sm:px-6 sm:py-3.5 sm:text-sm ${
                    room.featured
                      ? 'bg-[#C8792C] text-[#FFF9F0] shadow-md hover:bg-[#F4D9A0] hover:text-[#3B2C1E]'
                      : 'bg-[#5B4632] text-[#F4D9A0] hover:bg-[#C8792C] hover:text-[#FFF9F0]'
                  }`}
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
