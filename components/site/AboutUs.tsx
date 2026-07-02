import { siteConfig } from '@/lib/config';

const values = [
  {
    title: 'Local Service',
    description:
      'We serve ILLINOIS / WISCONSIN / INDIANA and nearby suburbs with personal, in-home consultation and professional installation.',
  },
  {
    title: 'Custom-Made Quality',
    description:
      'Every blind, shade, curtain, and drapery solution is measured and designed for your exact windows.',
  },
  {
    title: 'Smart Comfort',
    description:
      'From cordless safety options to motorized smart-home solutions, we make window treatments easier to live with.',
  },
  {
    title: 'Professional Installation',
    description:
      'Our team handles measurement, product selection, and installation with care from start to finish.',
  },
];

const process = [
  'Free in-home consultation',
  'Professional measurements',
  'Style, fabric, and product guidance',
  'Custom production',
  'Clean and precise installation',
];

export default function AboutUs() {
  return (
    <main className="overflow-hidden bg-[#F7F2EA]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#041B38] px-4 py-16 text-white lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#C99A3E]/20 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-[32rem] w-[32rem] rounded-full bg-[#0b4ea2]/25 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.10),transparent_32%)]" />
        </div>

        <div className="container-max relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
            <div>
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.28em] text-[#C99A3E]">
                About EBlindstore ILLINOIS / WISCONSIN / INDIANA
              </p>

              <h1 className="max-w-3xl font-serif text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:text-7xl">
                Custom Window Treatments Made Simple.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                We help homeowners upgrade their spaces with custom blinds,
                shades, curtains, drapery, and motorized window treatments
                designed for comfort, privacy, and style.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/#appointment"
                  className="inline-flex items-center justify-center rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
                >
                  Book Free Consultation
                </a>

                <a
                  href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.08] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
                >
                  📞 {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[#C99A3E]/20 blur-2xl" />

              <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.28)]">
                <img
                  src="/images/why-choose-us.jpg"
                  alt="EBlindstore custom window treatments"
                  className="h-[360px] w-full object-cover sm:h-[460px] lg:h-[520px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="relative bg-[#F7F2EA] py-16 lg:py-24">
        <div className="container-max">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
                Our Story
              </p>

              <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
                Designed Around Your Home, Not a Catalog.
              </h2>
            </div>

            <div className="space-y-5 text-base leading-8 text-[#64748B]">
              <p>
                At EBlindstore ILLINOIS / WISCONSIN / INDIANAago, we believe window treatments should do
                more than cover a window. They should improve the way your home
                feels, functions, and looks every day.
              </p>

              <p>
                That is why our process starts with your space. We help you
                choose the right product, fabric, color, privacy level, light
                control, and motorization option before anything is ordered.
              </p>

              <p>
                From free consultation to professional installation, our goal is
                to make the entire experience simple, clear, and stress-free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-max">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
              Why Homeowners Choose Us
            </p>

            <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
              Premium Service from Start to Finish.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#64748B]">
              We combine personal guidance, custom products, and professional
              installation for a better window treatment experience.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[1.6rem] border border-[#E6E1D8] bg-[#F7F2EA] p-6 shadow-[0_18px_45px_rgba(4,27,56,0.06)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_28px_70px_rgba(4,27,56,0.12)]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#082A55] text-sm font-extrabold text-white">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#082A55]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#64748B]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>


      {/* Service Area CTA */}
      <section className="bg-[#041B38] px-4 py-14 text-white lg:py-16">
        <div className="container-max">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/[0.06] px-6 py-8 text-center shadow-[0_28px_85px_rgba(0,0,0,0.25)] backdrop-blur sm:px-8 lg:flex-row lg:text-left">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Serving ILLINOIS / WISCONSIN / INDIANA & Nearby Suburbs
              </p>

              <h2 className="font-serif text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Ready to Upgrade Your Windows?
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
                Book your free in-home consultation and let our team help you
                find the perfect custom window treatment solution.
              </p>
            </div>

            <a
              href="/#appointment"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
            >
              Book Free Consultation →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}