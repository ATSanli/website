'use client';

import { useState } from 'react';
import Link from 'next/link';
import { faqs } from '@/data/faqs';

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(faqs[0]?.id ?? null);

  const visibleFaqs = faqs.slice(0, 6);

  return (
    <section
      id="faq"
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
            Frequently Asked Questions
          </p>

          <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
            Everything You Need to Know
            <br className="hidden sm:block" /> Before Your Consultation
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#64748B]">
            Have questions about custom blinds, shades, curtains, drapery, or
            installation? Here are the answers homeowners ask most often.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          {/* Left CTA Card */}
          <div className="overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#F7F2EA] shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
            <div className="relative min-h-[420px] p-6 sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(201,154,62,0.18),transparent_28%),linear-gradient(135deg,#f7f2ea_0%,#ffffff_55%,#edf3f8_100%)]" />

              <div className="relative z-10">
                <div className="mb-6 inline-flex rounded-full border border-[#E6E1D8] bg-white/80 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#082A55] shadow-sm backdrop-blur">
                  Need Help Choosing?
                </div>

                <h3 className="font-serif text-3xl font-bold leading-tight text-[#082A55] sm:text-4xl">
                  Not Sure Which Window Treatment Fits Your Home?
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#64748B]">
                  Our team can help you compare fabrics, privacy levels, light
                  control, measurements, and installation options during your free
                  consultation.
                </p>

                <div className="mt-7 space-y-3">
                  {[
                    'Free in-home consultation',
                    'Custom measurements',
                    'Style and fabric guidance',
                    'Professional installation',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#082A55] text-xs font-bold text-white shadow-sm">
                        ✓
                      </span>
                      <span className="text-sm font-bold text-[#082A55]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="#appointment"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[#082A55] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.25)] transition hover:bg-[#041B38]"
                >
                  Book Free Consultation
                </a>
              </div>

              {/* Decorative question mark */}
              <div className="absolute -bottom-10 -right-4 font-serif text-[12rem] font-bold leading-none text-[#082A55]/5">
                ?
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {visibleFaqs.map((faq, index) => {
              const isOpen = openId === faq.id;

              return (
                <div
                  key={faq.id}
                  className={`group overflow-hidden rounded-[1.35rem] border bg-white shadow-[0_16px_42px_rgba(4,27,56,0.08)] transition duration-300 ${
                    isOpen
                      ? 'border-[#C99A3E]/60 shadow-[0_24px_60px_rgba(4,27,56,0.14)]'
                      : 'border-[#E6E1D8] hover:border-[#C99A3E]/45'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left transition hover:bg-[#F7F2EA]/55 sm:px-6"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition ${
                          isOpen
                            ? 'bg-[#C99A3E] text-white'
                            : 'bg-[#F7F2EA] text-[#082A55]'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <h3 className="text-base font-bold leading-snug text-[#082A55] sm:text-lg">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6E1D8] bg-white text-xl font-light text-[#082A55] transition duration-300 ${
                        isOpen ? 'rotate-45 border-[#C99A3E] text-[#C99A3E]' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${faq.id}`}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-[#E6E1D8] px-5 pb-5 pt-4 sm:px-6">
                        <p className="text-sm leading-7 text-[#64748B] sm:text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#082A55] shadow-[0_28px_80px_rgba(4,27,56,0.20)]">
          <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Still have questions?
              </p>

              <h3 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                We’ll Help You Find the Right Window Solution.
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                Tell us about your home and our team will guide you through the
                best options for style, privacy, light control, and budget.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="#appointment"
                className="rounded-full bg-[#C99A3E] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
              >
                Request Free Quote
              </a>

              <Link
                href="/faq"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
              >
                See All FAQs
              </Link>
            </div>
          </div>
        </div>

        {/* Micro trust text */}
        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#64748B]">
          <span>Free Consultation</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
          <span>No Obligation</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
          <span>Quick Response</span>
        </div>
      </div>
    </section>
  );
}