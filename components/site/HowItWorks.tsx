'use client';

import { howItWorks } from '@/data/services';

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#F7F2EA] py-16 lg:py-24"
    >
      {/* Background details */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#082A55]/10 blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
            How It Works
          </p>

          <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
            Four Simple Steps to
            <br className="hidden sm:block" /> Perfect Window Treatments
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#64748B]">
            From your first quote request to professional installation, our process is
            simple, personal, and designed around your home.
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[8%] right-[8%] top-[4.6rem] h-px bg-[#D8CFC0]" />
            <div className="absolute left-[8%] right-[8%] top-[4.6rem] h-px bg-gradient-to-r from-[#082A55] via-[#C99A3E] to-[#082A55] opacity-80" />

            <div className="grid grid-cols-4 gap-6">
              {howItWorks.map((step, index) => (
                <div key={step.step} className="group relative text-center">
                  {/* Number badge */}
                  <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.10)] transition duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_28px_70px_rgba(4,27,56,0.16)]">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#082A55] to-[#041B38] text-white shadow-[0_14px_35px_rgba(8,42,85,0.25)] ring-4 ring-[#F7F2EA]">
                      <span className="text-3xl">{step.icon}</span>
                    </div>
                  </div>

                  <div className="rounded-[1.35rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_14px_40px_rgba(4,27,56,0.08)] transition duration-300 group-hover:-translate-y-1 group-hover:border-[#C99A3E]/50 group-hover:shadow-[0_24px_55px_rgba(4,27,56,0.14)]">
                    <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                      Step {String(index + 1).padStart(2, '0')}
                    </p>

                    <h3 className="text-xl font-bold leading-tight text-[#082A55]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-[#64748B]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tablet / Mobile Timeline */}
        <div className="lg:hidden">
          <div className="relative mx-auto max-w-2xl">
            <div className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-[#082A55] via-[#C99A3E] to-[#082A55]" />

            <div className="space-y-5">
              {howItWorks.map((step, index) => (
                <div key={step.step} className="relative flex gap-5">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#082A55] text-white shadow-[0_12px_25px_rgba(8,42,85,0.25)] ring-4 ring-[#F7F2EA]">
                    <span className="text-xl">{step.icon}</span>
                  </div>

                  <div className="flex-1 rounded-[1.35rem] border border-[#E6E1D8] bg-white p-5 shadow-[0_14px_40px_rgba(4,27,56,0.08)]">
                    <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                      Step {String(index + 1).padStart(2, '0')}
                    </p>

                    <h3 className="text-lg font-bold leading-tight text-[#082A55]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#64748B]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
          <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Ready to start?
              </p>

              <h3 className="font-serif text-3xl font-bold leading-tight text-[#082A55] sm:text-4xl">
                Book Your Free In-Home Consultation
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#64748B] sm:text-base">
                Tell us about your project and we’ll help you choose the perfect
                window treatment solution.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center rounded-full bg-[#082A55] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.25)] transition hover:bg-[#041B38]"
              >
                Request Free Quote
              </a>

              <a
                href="tel:+13129989594"
                className="inline-flex items-center justify-center rounded-full border border-[#082A55]/20 bg-white px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}