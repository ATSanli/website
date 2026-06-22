'use client';

import { howItWorks } from '@/data/services';

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#F7F2EA] py-10 lg:py-12"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#082A55]/10 blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
          {/* Left Content */}
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              How It Works
            </p>

            <h2 className="max-w-xl font-serif text-3xl font-bold leading-tight tracking-[-0.02em] text-[#082A55] sm:text-4xl lg:text-5xl">
              Four Simple Steps to Perfect Window Treatments.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-6 text-[#64748B] sm:text-base sm:leading-7">
              From your first quote request to professional installation, our
              process is simple, personal, and designed around your home.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {howItWorks.map((step, index) => (
                <div
                  key={step.step}
                  className="rounded-[1.25rem] border border-[#E6E1D8] bg-white p-4 shadow-[0_14px_35px_rgba(4,27,56,0.06)]"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#082A55] text-lg text-white">
                      {step.icon}
                    </div>

                    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                      Step {String(index + 1).padStart(2, '0')}
                    </p>
                  </div>

                  <h3 className="text-base font-bold leading-tight text-[#082A55]">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center rounded-full bg-[#082A55] px-6 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.24)] transition hover:bg-[#041B38]"
              >
                Book Free Consultation
              </a>

              <a
                href="tel:+13129989594"
                className="inline-flex items-center justify-center rounded-full border border-[#082A55]/20 bg-white px-6 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Right Video With Title */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[#082A55]/10 blur-2xl" />

            <div className="overflow-hidden rounded-[1.7rem] border border-white/70 bg-white/80 shadow-[0_24px_65px_rgba(4,27,56,0.16)] backdrop-blur-md">
              {/* Video Title */}
              <div className="bg-gradient-to-br from-[#082A55] via-[#062347] to-[#041B38] px-6 py-6 text-white sm:px-7">
                <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                  Recently Moved?
                </p>

                <h3 className="max-w-md font-serif text-2xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-3xl">
                  Upgrade Your New Home with Smart Window Treatments.
                </h3>

                <p className="mt-3 max-w-md text-sm font-medium leading-6 text-white/78">
                  From custom blinds and shades to motorized, smart-home-ready solutions.
                </p>
              </div>

              {/* Video */}
              <div className="relative h-[300px] overflow-hidden bg-[#041B38] sm:h-[360px] lg:h-[390px]">
                <video
                  className="h-full w-full scale-[1.18] object-cover object-[center_88%] opacity-95"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/images/hero-blinds-bg.png"
                  aria-hidden="true"
                >
                  <source
                    src="/videos/eblind_store_installation_video.mp4"
                    type="video/mp4"
                  />
                </video>

                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#041B38]/35" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/35" />

                <div className="absolute bottom-5 left-5 right-5">
                  <div className="grid grid-cols-2 gap-3">

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}