'use client';

import { siteConfig } from '@/lib/config';

export default function FinalCTA() {
  const handlePhoneClick = () => {
    window.location.href = `tel:${siteConfig.phone}`;
  };

  const scrollToAppointment = () => {
    const element = document.getElementById('appointment');
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="final-cta"
      className="relative overflow-hidden bg-[#041B38] py-16 text-white lg:py-24"
    >
      {/* Premium background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-10 h-96 w-96 rounded-full bg-[#C99A3E]/20 blur-3xl" />
        <div className="absolute -right-28 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#0b4ea2]/25 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.10),transparent_32%)]" />
      </div>

      <div className="container-max relative z-10">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2.3rem] border border-white/10 bg-white/[0.06] shadow-[0_35px_100px_rgba(0,0,0,0.25)] backdrop-blur">
          <div className="grid grid-cols-1 items-center gap-10 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-12 xl:p-14">
            {/* Left Content */}
            <div>
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
                Ready to Transform Your Windows?
              </p>

              <h2 className="max-w-3xl font-serif text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
                Get Your Free
                <br />
                Window Treatment Quote
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                Book your free in-home consultation today and discover custom
                blinds, shades, curtains, and drapery designed perfectly for
                your Chicago home.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {['No Obligation', '100% Free', 'Quick Response'].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-4 text-center"
                  >
                    <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#C99A3E] text-sm font-bold text-white">
                      ✓
                    </div>

                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/85">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Action Card */}
            <div className="rounded-[2rem] border border-white/10 bg-white p-6 text-[#082A55] shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-8">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Free Consultation
              </p>

              <h3 className="font-serif text-3xl font-bold leading-tight text-[#082A55]">
                Let’s Find the Perfect Fit for Your Home.
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#64748B]">
                Tell us about your project and our team will help you choose the
                right style, fabric, and installation solution.
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={scrollToAppointment}
                  className="rounded-full bg-[#082A55] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.25)] transition hover:bg-[#041B38]"
                >
                  {siteConfig.primaryCTA || 'Book Free Consultation'}
                </button>

                <button
                  type="button"
                  onClick={handlePhoneClick}
                  className="rounded-full border border-[#082A55]/20 bg-[#F7F2EA] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white"
                >
                  📞 Call Now
                </button>
              </div>

              <div className="mt-7 rounded-2xl border border-[#E6E1D8] bg-[#F7F2EA] p-4">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                  Available for Consultation
                </p>

                <p className="mt-2 text-sm font-semibold text-[#082A55]">
                  Monday – Saturday, 9:00 AM – 6:00 PM
                </p>

                <p className="mt-1 text-sm text-[#64748B]">
                  Sunday by appointment
                </p>

                <p className="mt-3 text-sm font-bold text-[#082A55]">
                  {siteConfig.phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom micro trust text only, not footer */}
        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs font-bold uppercase tracking-[0.16em] text-white/55">
          <span>Free In-Home Consultation</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
          <span>Custom Measurements</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
          <span>Professional Installation</span>
        </div>
      </div>
    </section>
  );
}