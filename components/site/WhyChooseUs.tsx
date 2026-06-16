'use client';

import { whyChooseUs } from '@/data/services';

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-16 lg:py-24"
    >
      {/* Background details */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-20 h-80 w-80 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute -right-28 bottom-10 h-96 w-96 rounded-full bg-[#082A55]/10 blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-20">
          {/* Left visual card */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#082A55]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#F7F2EA] shadow-[0_28px_80px_rgba(4,27,56,0.14)]">
              <div className="relative h-[420px] w-full overflow-hidden sm:h-[500px] lg:h-[560px]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,154,62,0.18),transparent_28%),linear-gradient(135deg,#f7f2ea_0%,#ffffff_55%,#e9eef5_100%)]" />

                {/* Decorative window mockup */}
                <div className="absolute left-1/2 top-12 h-[72%] w-[68%] -translate-x-1/2 overflow-hidden rounded-t-[2rem] border-[10px] border-white bg-white shadow-[0_24px_60px_rgba(4,27,56,0.18)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#dbe7f3] via-[#f8fafc] to-[#d7c6a4]" />

                  {/* Curtain panels */}
                  <div className="absolute left-0 top-0 h-full w-[30%] bg-gradient-to-r from-[#082A55]/95 via-[#123c70]/90 to-[#082A55]/45" />
                  <div className="absolute right-0 top-0 h-full w-[30%] bg-gradient-to-l from-[#082A55]/95 via-[#123c70]/90 to-[#082A55]/45" />

                  {/* Sheer center */}
                  <div className="absolute left-[28%] top-0 h-full w-[44%] bg-white/45 backdrop-blur-[1px]" />

                  {/* Window lines */}
                  <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/70" />
                  <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/70" />
                </div>

                {/* Floating stats */}
                <div className="absolute bottom-6 left-6 right-6 rounded-[1.4rem] border border-white/70 bg-white/90 p-5 shadow-[0_18px_45px_rgba(4,27,56,0.14)] backdrop-blur">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="font-serif text-3xl font-bold text-[#082A55]">100%</p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                        Custom Fit
                      </p>
                    </div>

                    <div className="border-x border-[#E6E1D8]">
                      <p className="font-serif text-3xl font-bold text-[#082A55]">Free</p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                        Consultation
                      </p>
                    </div>

                    <div>
                      <p className="font-serif text-3xl font-bold text-[#082A55]">Local</p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                        Chicago
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Small badge */}
            <div className="absolute -right-2 top-8 hidden rounded-full border border-[#E6E1D8] bg-white px-5 py-3 shadow-[0_16px_35px_rgba(4,27,56,0.12)] sm:block lg:-right-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                Premium Service
              </p>
            </div>
          </div>

          {/* Right content */}
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
              Why Choose EBlind Store
            </p>

            <h2 className="max-w-2xl font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
              Designed for Chicago Homes.
              <br className="hidden sm:block" /> Built Around You.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[#64748B]">
              We combine expert craftsmanship, premium materials, and personalized
              guidance to deliver window treatments that fit your home, your style,
              and your everyday comfort.
            </p>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {whyChooseUs.map((reason, index) => (
                <div
                  key={reason.title}
                  className="group relative overflow-hidden rounded-[1.35rem] border border-[#E6E1D8] bg-white p-5 shadow-[0_14px_40px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#C99A3E]/50 hover:shadow-[0_24px_55px_rgba(4,27,56,0.14)]"
                >
                  <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#C99A3E] transition-all duration-300 group-hover:w-full" />

                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F2EA] text-2xl shadow-inner ring-1 ring-[#E6E1D8] transition duration-300 group-hover:bg-[#082A55]">
                      <span className="transition duration-300 group-hover:scale-110">
                        {reason.icon || '✓'}
                      </span>
                    </div>

                    <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold leading-snug text-[#082A55]">
                    {reason.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center rounded-full bg-[#082A55] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.25)] transition hover:bg-[#041B38]"
              >
                Book Free Consultation
              </a>

              <a
                href="#gallery"
                className="inline-flex items-center justify-center rounded-full border border-[#082A55]/20 bg-white px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white"
              >
                View Our Work
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-[0.16em] text-[#64748B]">
              <span>Free Quote</span>
              <span className="h-1 w-1 rounded-full bg-[#C99A3E]" />
              <span>Made To Measure</span>
              <span className="h-1 w-1 rounded-full bg-[#C99A3E]" />
              <span>Professional Install</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}