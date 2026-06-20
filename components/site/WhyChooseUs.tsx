import { whyChooseUs } from '@/data/services';

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-14 lg:py-6"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-20 h-72 w-72 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute -right-28 bottom-10 h-80 w-80 rounded-full bg-[#082A55]/10 blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[#082A55]/10 blur-2xl" />

            <div className="overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#F7F2EA] shadow-[0_28px_80px_rgba(4,27,56,0.14)]">
              <div className="relative h-[360px] w-full overflow-hidden sm:h-[430px] lg:h-[500px]">
                <img
                  src="/images/why-choose-us.jpg"
                  alt="Custom window treatments installation"
                  className="h-full w-full object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#041B38]/45" />

                <div className="absolute bottom-5 left-5 right-5 rounded-[1.3rem] border border-white/60 bg-white/90 p-5 shadow-[0_18px_45px_rgba(4,27,56,0.14)] backdrop-blur">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <p className="font-serif text-2xl font-bold text-[#082A55]">
                        Free
                      </p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                        Quote
                      </p>
                    </div>

                    <div className="border-x border-[#E6E1D8]">
                      <p className="font-serif text-2xl font-bold text-[#082A55]">
                        100%
                      </p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                        Custom
                      </p>
                    </div>

                    <div>
                      <p className="font-serif text-2xl font-bold text-[#082A55]">
                        Local
                      </p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                        Chicago
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              Why Choose EBlind Store
            </p>

            <h2 className="max-w-xl font-serif text-3xl font-bold leading-tight tracking-[-0.02em] text-[#082A55] sm:text-4xl lg:text-5xl">
              Custom Window Treatments, Made Simple.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#64748B]">
              We help Chicago homeowners choose, customize, and install the
              perfect blinds, shades, curtains, and motorized window treatments.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {whyChooseUs.slice(0, 4).map((reason) => (
                <div
                  key={reason.title}
                  className="rounded-[1.25rem] border border-[#E6E1D8] bg-[#F7F2EA]/70 p-5 shadow-[0_14px_35px_rgba(4,27,56,0.06)]"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#082A55] text-lg text-white">
                    {reason.icon || '✓'}
                  </div>

                  <h3 className="text-base font-bold text-[#082A55]">
                    {reason.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
          </div>
        </div>
      </div>
    </section>
  );
}