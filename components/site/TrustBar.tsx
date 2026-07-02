'use client';

import { trustPoints } from '@/data/services';

export default function TrustBar() {
  const points = trustPoints.slice(0, 4);

  return (
    <div className="relative z-20">
      <div className="container-max">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
          {/* Premium soft background */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-[#C99A3E]/10 blur-3xl" />
            <div className="absolute -right-20 -bottom-20 h-52 w-52 rounded-full bg-[#082A55]/10 blur-3xl" />
          </div>

          <div className="relative grid grid-cols-1 divide-y divide-[#E6E1D8] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {points.map((point, idx) => (
              <div
                key={point.title}
                className="group relative flex items-start gap-4 px-5 py-6 transition duration-300 hover:bg-[#F7F2EA]/70 sm:px-6 lg:px-7"
              >
                {/* Top accent line on hover */}
                <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#C99A3E] transition-all duration-300 group-hover:w-full" />

                {/* Icon */}
                <div className="relative shrink-0">
                  <div className="absolute inset-0 rounded-full bg-[#C99A3E]/25 blur-md transition duration-300 group-hover:bg-[#C99A3E]/40" />

                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#082A55] to-[#041B38] text-lg text-white shadow-[0_12px_25px_rgba(8,42,85,0.25)] ring-4 ring-[#F7F2EA] transition duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                    {point.icon || '✓'}
                  </div>
                </div>

                {/* Content */}
                <div className="min-w-0">
                  <p className="mb-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </p>

                  <h4 className="text-base font-bold leading-snug text-[#082A55]">
                    {point.title}
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-[#64748B]">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom micro trust text */}
        <div className="mx-auto mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#64748B]">
          <span>ILLINOIS / WISCONSIN / INDIANA Area Service</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
          <span>No Obligation Quote</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
          <span>Made To Measure</span>
        </div>
      </div>
    </div>
  );
}