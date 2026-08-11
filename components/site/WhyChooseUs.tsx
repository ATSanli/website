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
<div className="relative mx-auto w-full max-w-md lg:max-w-none">
  <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[#082A55]/10 blur-2xl" />

  <div className="overflow-hidden rounded-[1.7rem] border border-white/70 bg-white/55 shadow-[0_24px_65px_rgba(4,27,56,0.16)] backdrop-blur-md">
    <div className="relative h-[210px] w-full overflow-hidden rounded-[1.5rem] border border-white/70 bg-[#F7F2EA] sm:h-[300px] lg:h-[250px] lg:w-[600px]">
      <img
        src="/images/why-choose-us.jpg"
        alt="Custom window treatments installation"
        className="h-full w-full object-cover object-center opacity-95"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#041B38]/8 via-transparent to-[#041B38]/35" />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/45" />

      <div className="absolute bottom-3 left-3 rounded-full border border-white/50 bg-white/75 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#082A55] backdrop-blur-md">
        Premium Service
      </div>
    </div>
  </div>
</div>

          {/* Content */}
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              Why Choose Eblindstore
            </p>

            <h2 className="max-w-xl font-serif text-3xl font-bold leading-tight tracking-[-0.02em] text-[#082A55] sm:text-4xl lg:text-5xl">
              Custom Window Treatments, Made Simple.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#64748B]">
              We help ILLINOIS / WISCONSIN / INDIANA homeowners choose, customize, and install the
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

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}