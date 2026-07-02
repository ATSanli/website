'use client';

import { serviceAreas } from '@/data/serviceAreas';
import { siteConfig } from '@/lib/config';

export default function ServiceAreas() {
  const handlePhoneClick = () => {
    window.location.href = `tel:${siteConfig.phone}`;
  };

  const chicagoNeighborhoods = serviceAreas
    .filter((area) => area.zone && area.type === 'neighborhood')
    .slice(0, 8);

  const suburbs = serviceAreas
    .filter((area) => area.type === 'suburb')
    .slice(0, 8);

  const featuredAreas = [
    'Lincoln Park',
    'Lakeview',
    'West Loop',
    'River North',
    'Logan Square',
    'Oak Brook',
    'Naperville',
    'Evanston',
  ];

  return (
    <section
      id="service-areas"
      className="relative overflow-hidden bg-[#F7F2EA] py-16 lg:py-24"
    >
      {/* Background details */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-16 h-80 w-80 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-[#082A55]/10 blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
            Service Areas
          </p>

          <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
            Proudly Serving ILLINOIS / WISCONSIN / INDIANA
            <br className="hidden sm:block" /> & Nearby Areas
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#64748B]">
            Professional window treatment consultation, custom measurements, and
            installation services across ILLINOIS / WISCONSIN / INDIANA and surrounding suburbs.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Left Visual / Map Card */}
          <div className="relative overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_28px_80px_rgba(4,27,56,0.12)]">
            <div className="relative min-h-[620px] p-6 sm:p-8 lg:min-h-[560px]">
              {/* Map style background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(201,154,62,0.18),transparent_28%),linear-gradient(135deg,#ffffff_0%,#f7f2ea_48%,#edf3f8_100%)]" />

              {/* Decorative street lines */}
              <div className="pointer-events-none absolute inset-0 opacity-30">
                <div className="absolute left-10 top-24 h-[2px] w-[85%] rotate-[-12deg] bg-[#082A55]/20" />
                <div className="absolute left-4 top-64 h-[2px] w-[92%] rotate-[9deg] bg-[#082A55]/20" />
                <div className="absolute left-16 bottom-36 h-[2px] w-[80%] rotate-[-6deg] bg-[#082A55]/20" />
                <div className="absolute left-24 top-12 h-[82%] w-[2px] rotate-[8deg] bg-[#082A55]/15" />
                <div className="absolute right-28 top-14 h-[76%] w-[2px] rotate-[-10deg] bg-[#082A55]/15" />
              </div>

              <div className="relative z-10 flex min-h-[560px] flex-col lg:min-h-[500px]">
                {/* Top content */}
                <div>
                  <div className="mb-5 inline-flex rounded-full border border-[#E6E1D8] bg-white/85 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#082A55] shadow-sm backdrop-blur">
                    ILLINOIS / WISCONSIN / INDIANA Area Coverage
                  </div>

                  <h3 className="max-w-sm font-serif text-3xl font-bold leading-tight text-[#082A55] sm:text-4xl">
                    Local Service.
                    <br />
                    Custom Fit.
                    <br />
                    Premium Results.
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-[#64748B]">
                    From downtown condos to suburban homes, our team helps homeowners
                    choose the right blinds, shades, curtains, and drapery for every room.
                  </p>
                </div>

                {/* Map / pins area */}
                <div className="relative mt-8 min-h-[190px] flex-1 rounded-[1.5rem] border border-white/60 bg-white/35 shadow-inner backdrop-blur-sm sm:min-h-[220px]">
                  <div className="absolute left-[18%] top-[42%] z-20">
                    <LocationPin label="Chicago" active />
                  </div>

                  <div className="absolute right-[16%] top-[22%] z-20">
                    <LocationPin label="Evanston" />
                  </div>

                  <div className="absolute right-[18%] bottom-[24%] z-20">
                    <LocationPin label="Oak Brook" />
                  </div>

                  <div className="absolute left-[28%] bottom-[18%] z-20">
                    <LocationPin label="Naperville" />
                  </div>

                  {/* Center glow */}
                  <div className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C99A3E]/15 blur-2xl" />
                </div>

                {/* Bottom stats - no longer absolute */}
                <div className="mt-6 rounded-[1.4rem] border border-white/70 bg-white/90 p-5 shadow-[0_18px_45px_rgba(4,27,56,0.14)] backdrop-blur-2xl">
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <p className="font-serif text-3xl font-bold text-[#082A55]">
                        20+
                      </p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                        Areas
                      </p>
                    </div>

                    <div className="border-x border-[#E6E1D8]">
                      <p className="font-serif text-3xl font-bold text-[#082A55]">
                        Free
                      </p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                        Visit
                      </p>
                    </div>

                    <div>
                      <p className="font-serif text-3xl font-bold text-[#082A55]">
                        Local
                      </p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                        Team
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Area Lists */}
          <div className="grid grid-cols-1 gap-6">
            {/* Featured Areas */}
            <div className="overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_24px_70px_rgba(4,27,56,0.10)] sm:p-8">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                    Popular Areas
                  </p>

                  <h3 className="font-serif text-3xl font-bold text-[#082A55]">
                    We Come to You
                  </h3>
                </div>

                <p className="text-sm font-semibold text-[#64748B]">
                  ILLINOIS / WISCONSIN / INDIANA & Suburbs
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {featuredAreas.map((area) => (
                  <div
                    key={area}
                    className="group rounded-2xl border border-[#E6E1D8] bg-[#F7F2EA] px-4 py-4 text-center transition duration-300 hover:-translate-y-1 hover:border-[#C99A3E]/50 hover:bg-white hover:shadow-[0_16px_35px_rgba(4,27,56,0.10)]"
                  >
                    <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#082A55] text-sm text-white shadow-[0_10px_22px_rgba(8,42,85,0.22)] transition group-hover:bg-[#C99A3E]">
                      📍
                    </div>

                    <p className="text-sm font-bold leading-tight text-[#082A55]">
                      {area}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Neighborhoods + Suburbs */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <AreaGroup
                title="Chicago Neighborhoods"
                label="City Service"
                areas={chicagoNeighborhoods}
              />

              <AreaGroup
                title="Surrounding Suburbs"
                label="Nearby Areas"
                areas={suburbs}
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#082A55] shadow-[0_28px_80px_rgba(4,27,56,0.20)]">
          <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Not sure if we service your area?
              </p>

              <h3 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                Call Us Today and We’ll Confirm Availability.
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                Our team serves many ILLINOIS / WISCONSIN / INDIANA neighborhoods and nearby suburbs. Reach
                out for a free consultation and we’ll help you get started.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={handlePhoneClick}
                className="rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
              >
                Call Us Today
              </button>

              <a
                href="#appointment"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
              >
                Request Free Quote
              </a>

              <p className="text-center text-sm font-semibold text-white/75">
                {siteConfig.phone}
              </p>
            </div>
          </div>
        </div>

        {/* Micro trust text */}
        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#64748B]">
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

function AreaGroup({
  title,
  label,
  areas,
}: {
  title: string;
  label: string;
  areas: { name: string }[];
}) {
  return (
    <div className="rounded-[1.6rem] border border-[#E6E1D8] bg-white p-5 shadow-[0_18px_45px_rgba(4,27,56,0.08)]">
      <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
        {label}
      </p>

      <h3 className="mb-5 font-serif text-2xl font-bold text-[#082A55]">
        {title}
      </h3>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {areas.map((area) => (
          <div
            key={area.name}
            className="group flex items-center gap-3 rounded-xl border border-[#E6E1D8] bg-[#F7F2EA] px-3 py-3 transition duration-300 hover:border-[#C99A3E]/50 hover:bg-white hover:shadow-sm"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs shadow-sm transition group-hover:bg-[#082A55] group-hover:text-white">
              ✓
            </span>

            <p className="text-sm font-bold leading-tight text-[#082A55]">
              {area.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LocationPin({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <div className="group relative">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-full text-sm text-white shadow-[0_14px_30px_rgba(4,27,56,0.22)] ring-4 ring-white/70 ${
          active ? 'bg-[#C99A3E]' : 'bg-[#082A55]'
        }`}
      >
        ●
      </div>

      <div className="absolute left-1/2 top-12 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold text-[#082A55] shadow-md sm:block">
        {label}
      </div>
    </div>
  );
}