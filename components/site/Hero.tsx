'use client';

import type { MouseEvent } from 'react';
import { siteConfig } from '@/lib/config';
import Button from '@/components/ui/Button';
import AppointmentForm from '@/components/site/AppointmentForm';

export default function Hero() {
  const handlePhoneClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const cleanPhone = siteConfig.phone.replace(/[^\d+]/g, '');
    window.location.href = `tel:${cleanPhone}`;
  };

  const scrollToAppointment = () => {
    const el = document.getElementById('appointment');

    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    window.location.href = '/#appointment';
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F7F2EA] pb-16 pt-14 lg:overflow-visible lg:pb-8 lg:pt-20"
    >
    {/* Hero background image */}
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <img
        src="/images/hero-blinds-bg.png"
        alt=""
        aria-hidden="true"
        className="h-full w-full object-cover opacity-100"
      />

      {/* Soft readable overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F7F2EA]/85 via-white/55 to-[#F7F2EA]/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-[#F7F2EA]/75" />

      {/* Navy depth on right side */}
      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#082A55]/12 to-transparent" />
    </div>  

      {/* Soft premium background details */}
      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <div className="absolute left-[-8rem] top-20 h-72 w-72 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute right-[-10rem] top-10 h-96 w-96 rounded-full bg-[#082A55]/10 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-20">
          {/* Left Content */}
          <div className="relative max-w-2xl pt-2 lg:pt-8">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#0b4ea2]">
              Premium Window Solutions
            </p>

            <h1 className="mb-6 font-serif text-4xl font-bold leading-[0.95] tracking-[-0.03em] text-[#082A55] sm:text-5xl md:text-6xl lg:text-7xl">
              Custom Blinds,
              <br />
              Shades & Curtains
              <br />
              in Chicago
            </h1>

            <p className="mb-7 max-w-xl text-base leading-8 text-[#24364f] sm:text-lg">
              Free in-home consultation, custom measurements, and professional
              installation for a perfect fit and timeless style.
            </p>

            <div className="mb-9 grid gap-3">
              {[
                'Made to Measure',
                'Fast & Professional Installation',
                'Local Chicago Service',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#082A55] text-xs font-bold text-white shadow-sm">
                    ✓
                  </span>

                  <span className="font-semibold text-[#082A55]">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button size="lg" onClick={scrollToAppointment}>
                {siteConfig.primaryCTA}
              </Button>

              <Button variant="outline" size="lg" onClick={handlePhoneClick}>
                📞 {siteConfig.secondaryCTA}
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#475569]">
              <span>🛡 No obligation</span>
              <span>◆ 100% Free</span>
              <span>⚡ Quick response</span>
            </div>
          </div>

          {/* Right Form */}
          <div
            id="appointment"
            className="relative z-30 mx-auto w-full max-w-xl lg:translate-y-20 xl:translate-y-28"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[#082A55]/10 blur-2xl" />

            <div className="overflow-hidden rounded-[1.65rem] border border-[#082A55]/20 bg-white shadow-[0_35px_90px_rgba(4,27,56,0.22)]">
              <div className="bg-gradient-to-br from-[#082A55] via-[#062347] to-[#041B38] px-6 py-6 text-center text-white sm:px-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C99A3E]">
                  Free In-Home Consultation
                </p>

                <h2 className="font-serif text-2xl font-bold leading-none tracking-[-0.02em] text-white/80 sm:text-3xl">
                  Get Free Window
                  <br />
                  Treatment Quote
                </h2>

                <div className="mx-auto mt-4 h-px w-16 bg-white" />

                <p className="mt-3 text-sm text-white/80">
                  No obligation. 100% Free.
                </p>
              </div>

              <div className="bg-white p-3.5 sm:p-4">
                <AppointmentForm
                  variant="mini"
                  submitLabel="Request Free Quote"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}