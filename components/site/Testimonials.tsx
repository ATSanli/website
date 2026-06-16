'use client';

import { testimonials } from '@/data/testimonials';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white py-16 lg:py-24"
    >
      {/* Background details */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-20 h-80 w-80 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-[#082A55]/10 blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
            Customer Testimonials
          </p>

          <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
            Trusted by Chicago
            <br className="hidden sm:block" /> Homeowners
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#64748B]">
            See why homeowners across Chicago choose EBlind Store for custom
            blinds, shades, curtains, drapery, and professional installation.
          </p>
        </div>

        {/* Featured Review Bar */}
        <div className="mx-auto mb-10 max-w-5xl overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#F7F2EA] shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
          <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="text-center lg:text-left">
              <p className="font-serif text-5xl font-bold text-[#082A55]">
                5.0
              </p>

              <div className="mt-2 flex justify-center gap-1 text-lg text-[#C99A3E] lg:justify-start">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>

              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-[#64748B]">
                Local Service Rating
              </p>
            </div>

            <div className="border-t border-[#E6E1D8] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-serif text-2xl font-bold leading-tight text-[#082A55]">
                Premium window treatments, personalized guidance, and a clean
                installation experience from start to finish.
              </p>

              <p className="mt-3 text-sm leading-6 text-[#64748B]">
                Our goal is to make every consultation simple, helpful, and
                tailored to your home.
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.id}
              className="group relative overflow-hidden rounded-[1.6rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-2 hover:border-[#C99A3E]/50 hover:shadow-[0_28px_70px_rgba(4,27,56,0.16)]"
            >
              {/* Top hover accent */}
              <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#C99A3E] transition-all duration-300 group-hover:w-full" />

              {/* Quote mark */}
              <div className="absolute right-5 top-5 font-serif text-7xl leading-none text-[#082A55]/5">
                ”
              </div>

              {/* Rating */}
              <div className="mb-5 flex items-center gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-lg text-[#C99A3E]">
                    ★
                  </span>
                ))}
              </div>

              {/* Text */}
              <p className="relative z-10 min-h-[150px] text-base italic leading-8 text-[#475569]">
                “{testimonial.text}”
              </p>

              {/* Author */}
              <div className="mt-7 border-t border-[#E6E1D8] pt-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#082A55] to-[#041B38] font-serif text-lg font-bold text-white shadow-[0_12px_25px_rgba(8,42,85,0.25)]">
                    {testimonial.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')
                      .slice(0, 2)}
                  </div>

                  <div className="min-w-0">
                    <p className="font-bold leading-tight text-[#082A55]">
                      {testimonial.name}
                    </p>

                    <p className="mt-1 text-sm text-[#64748B]">
                      {testimonial.location}
                    </p>
                  </div>
                </div>

                {testimonial.product && (
                  <div className="mt-4 inline-flex rounded-full border border-[#E6E1D8] bg-[#F7F2EA] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#082A55]">
                    {testimonial.product}
                  </div>
                )}
              </div>

              {/* Card number */}
              <div className="absolute bottom-5 right-5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]/70">
                {String(index + 1).padStart(2, '0')}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#082A55] shadow-[0_24px_70px_rgba(4,27,56,0.18)]">
          <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Join our happy customers
              </p>

              <h3 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                Ready for a Window Treatment Upgrade?
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
                Book your free in-home consultation and let us help you find
                the perfect style for your space.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
              >
                Book Free Consultation
              </a>

              <a
                href="tel:+13129989594"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Micro trust text */}
        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#64748B]">
          <span>Free Consultation</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
          <span>Custom Measurements</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
          <span>Professional Installation</span>
        </div>
      </div>
    </section>
  );
}