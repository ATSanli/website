export default function Installation() {
  const items = [
    'Free In-Home Consultation',
    'Custom-Made Solutions',
    'Professional Installation',
    'Motorization Experts',
  ];

  return (
    <section className="relative overflow-hidden bg-white py-14 lg:py-12">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-8rem] top-10 h-72 w-72 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute right-[-10rem] bottom-10 h-80 w-80 rounded-full bg-[#082A55]/10 blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
{/* Video */}
<div className="relative mx-auto w-full max-w-md lg:max-w-none">
  <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[#082A55]/10 blur-2xl" />

  {/* Desktop Video */}
  <div className="mb-7 hidden lg:block">
    <div className="relative h-[250px] w-[600px] overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/55 shadow-[0_24px_65px_rgba(4,27,56,0.16)] backdrop-blur-md">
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

      <div className="absolute inset-0 bg-gradient-to-b from-[#041B38]/8 via-transparent to-[#041B38]/35" />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/45" />
    </div>
  </div>

  {/* Mobile Video */}
  <div className="mb-4 overflow-hidden rounded-[1.4rem] border border-white/70 bg-white/60 shadow-[0_20px_55px_rgba(4,27,56,0.14)] backdrop-blur-md lg:hidden">
    <div className="relative h-[210px] overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/55 shadow-[0_24px_65px_rgba(4,27,56,0.16)] backdrop-blur-md">
      <video
        className="h-full w-full scale-[1.22] object-cover object-[center_82%] opacity-95"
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

      <div className="absolute inset-0 bg-gradient-to-b from-[#041B38]/8 via-transparent to-[#041B38]/35" />

      <div className="absolute bottom-3 left-3 rounded-full border border-white/50 bg-white/75 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#082A55] backdrop-blur-md">
        Professional Install
      </div>
    </div>
  </div>
</div>

          {/* Content */}
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              How We Work
            </p>

            <h2 className="max-w-xl font-serif text-3xl font-bold leading-tight tracking-[-0.02em] text-[#082A55] sm:text-4xl lg:text-5xl">
              From Measurement to Installation, We Handle Everything.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#64748B]">
              A simple, professional process designed to make your custom window
              treatment project easy from start to finish.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-[#E6E1D8] bg-[#F7F2EA]/70 px-4 py-4 shadow-[0_14px_35px_rgba(4,27,56,0.06)]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#082A55] text-xs font-bold text-white">
                    ✓
                  </span>

                  <span className="text-sm font-bold text-[#082A55]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-[#C99A3E]/25 bg-white px-5 py-4 shadow-[0_16px_40px_rgba(4,27,56,0.06)]">
              <p className="text-sm font-semibold leading-6 text-[#24364f]">
                Book your free consultation, choose your style, and let our team
                take care of measurement, production, and installation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}