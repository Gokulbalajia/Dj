import { Camera, FileCheck2, IdCard } from 'lucide-react';
import { ADMISSION_DOCUMENTS } from '../data/pgData';

export function DocumentsSection() {
  return (
    <section id="documents" className="bg-[#FFFDF9] py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-2xl border border-[#5B4632]/15 bg-[#FBF6EE] p-5 shadow-sm sm:rounded-3xl sm:p-12">
          <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#C8792C] uppercase sm:text-xs sm:tracking-[0.22em]">
                <FileCheck2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Admission Requirements
              </span>
              <h2 className="mt-2 font-luxury text-2xl leading-tight font-bold text-[#3B2C1E] sm:mt-3 sm:text-4xl">
                Documents Required for Check-In
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#5B4632] sm:mt-3 sm:text-base">
                Simple, quick admission process. Please bring these two documents when
                joining DJ MEN&apos;S PG.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:col-span-7">
              {ADMISSION_DOCUMENTS.map((doc, idx) => {
                const Icon = idx === 0 ? IdCard : Camera;
                return (
                  <div
                    key={doc.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#5B4632]/15 bg-white p-4 transition hover:border-[#C8792C] sm:gap-4 sm:p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B4632] text-[#F4D9A0] sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#3B2C1E] sm:text-base">
                        {doc.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5B4632] sm:text-sm">
                        {doc.detail}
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
