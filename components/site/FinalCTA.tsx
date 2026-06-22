'use client';

import { siteConfig } from '@/lib/config';

export default function FinalCTA() {
  const handlePhoneClick = () => {
    const cleanPhone = siteConfig.phone.replace(/[^\d+]/g, '');
    window.location.href = `tel:${cleanPhone}`;
  };

  const scrollToAppointment = () => {
    const element = document.getElementById('appointment');

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    window.location.href = '/#appointment';
  };

  return (
    <section
      id="final-cta"
      className="relative overflow-hidden bg-[#041B38] py-10 text-white lg:py-12"
    >
      {/* Premium background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-0 h-80 w-80 rounded-full bg-[#C99A3E]/20 blur-3xl" />
        <div className="absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-[#0b4ea2]/25 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.10),transparent_32%)]" />
      </div>

      <div className="container-max relative z-10">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] shadow-[0_28px_85px_rgba(0,0,0,0.25)] backdrop-blur">
          <div className="grid grid-cols-1 items-center gap-7 px-6 py-7 sm:px-8 lg:grid-cols-[1.15fr_0.85fr_auto] lg:gap-8 lg:px-10 lg:py-8">
            {/* Left Text */}
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#C99A3E]">
                Ready to Transform Your Windows?
              </p>

              <h2 className="max-w-3xl font-serif text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                Get Your Free Window Treatment Quote
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/72 sm:text-base">
                Book your free in-home consultation for custom blinds, shades,
                curtains, drapery, and motorized window treatments.
              </p>
            </div>

            {/* Trust Items */}
            <div className="grid grid-cols-3 gap-3">
              {['No Obligation', '100% Free', 'Quick Response'].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/[0.07] px-3 py-4 text-center"
                >
                  <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#C99A3E] text-xs font-bold text-white">
                    ✓
                  </div>

                  <p className="text-[10px] font-bold uppercase leading-4 tracking-[0.12em] text-white/85">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 lg:min-w-[260px]">
              <button
                type="button"
                onClick={scrollToAppointment}
                className="rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.25)] transition hover:-translate-y-0.5 hover:bg-white hover:text-[#082A55]"
              >
                {siteConfig.primaryCTA || 'Book Free Consultation'}
              </button>

              <button
                type="button"
                onClick={handlePhoneClick}
                className="rounded-full border border-white/15 bg-white/[0.08] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white transition hover:border-white hover:bg-white hover:text-[#082A55]"
              >
                📞 {siteConfig.phone}
              </button>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="border-t border-white/10 bg-white/[0.04] px-6 py-4 sm:px-8 lg:px-10">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs font-bold uppercase tracking-[0.16em] text-white/55">
              <span>Free In-Home Consultation</span>
              <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
              <span>Custom Measurements</span>
              <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
              <span>Professional Installation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}