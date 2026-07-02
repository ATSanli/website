import Link from 'next/link';
import Footer from '@/components/site/Footer';
import { siteConfig } from '@/lib/config';

export const revalidate = 3600;

const faqs = [
  {
    question: 'Do you offer free consultations?',
    answer:
      'Yes. EBlind Store offers free consultation requests for custom blinds, shades, curtains, drapery, and motorized window treatments in ILLINOIS / WISCONSIN / INDIANA.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'We serve ILLINOIS / WISCONSIN / INDIANA and surrounding suburbs including Franklin Park, Lincoln Park, Lakeview, West Loop, River North, Oak Brook, Naperville, Evanston, Schaumburg and nearby locations.',
  },
  {
    question: 'What products do you offer?',
    answer:
      'We offer custom blinds, shades, curtains, drapery and motorized window treatment solutions for homes and businesses.',
  },
  {
    question: 'Can I request motorized blinds or shades?',
    answer:
      'Yes. We provide motorized window treatment options for modern homes, smart living spaces, and convenient light control.',
  },
  {
    question: 'Do you help with measurements?',
    answer:
      'Yes. Our process is designed to help customers with product selection, measurement guidance, and installation planning.',
  },
  {
    question: 'How do I request a quote?',
    answer:
      'You can request a quote by filling out the appointment form on the website or by calling our team directly.',
  },
  {
    question: 'Can I choose different fabrics and styles?',
    answer:
      'Yes. Depending on the product type, you can explore different materials, colors, textures, light-filtering options, blackout options, and design styles.',
  },
  {
    question: 'Are custom window treatments better than ready-made products?',
    answer:
      'Custom window treatments are designed for your specific windows, style preferences, light control needs, and privacy goals. They usually provide a better fit and a more premium finish.',
  },
  {
    question: 'How long does the process take?',
    answer:
      'Timing depends on the product type, customization level, and installation schedule. After your consultation, our team can provide a clearer timeline.',
  },
  {
    question: 'How can I contact EBlind Store?',
    answer:
      `You can call us at ${siteConfig.phone} or submit a free quote request through the website.`,
  },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#F7F2EA]">
      <section className="relative overflow-hidden bg-[#041B38] py-16 text-white lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#C99A3E]/20 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#0b4ea2]/20 blur-3xl" />
        </div>

        <div className="container-max relative z-10">
          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
              Frequently Asked Questions
            </p>

            <h1 className="font-serif text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl text-[#FFFFFF]">
              Questions About Custom
              <br className="hidden sm:block" /> Window Treatments?
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              Find quick answers about consultations, product options, service
              areas, measurements, installation planning and custom window
              treatment solutions.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#appointment"
                className="rounded-full bg-[#C99A3E] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
              >
                Request Free Quote
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#C99A3E]/10 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#082A55]/10 blur-3xl" />
        </div>

        <div className="container-max relative z-10">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
                Help Center
              </p>

              <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
                Common Questions
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
                Everything you need to know before booking a free consultation
                with EBlindstore.
              </p>
            </div>

            <Link
              href="/#appointment"
              className="rounded-full bg-[#082A55] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#041B38]"
            >
              Book Consultation
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <aside className="rounded-[2rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_18px_45px_rgba(4,27,56,0.08)] lg:sticky lg:top-28 lg:self-start">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Need Help?
              </p>

              <h3 className="font-serif text-3xl font-bold leading-tight text-[#082A55]">
                We Can Help You Choose the Right Solution.
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#64748B]">
                Not sure whether you need blinds, shades, curtains, drapery or
                motorization? Contact us and we’ll guide you.
              </p>

              <div className="mt-6 space-y-3">
                <InfoCard label="Phone" value={siteConfig.phone} />
                <InfoCard label="Service Area" value={siteConfig.serviceArea} />
                <InfoCard
                  label="Products"
                  value="Blinds, Shades, Curtains, Drapery, Motorization"
                />
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
                  className="rounded-full bg-[#082A55] px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#041B38]"
                >
                  Call Now
                </a>

                <Link
                  href="/contact"
                  className="rounded-full border border-[#082A55]/20 bg-[#F7F2EA] px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white"
                >
                  Contact Page
                </Link>
              </div>
            </aside>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <article
                  key={faq.question}
                  className="rounded-[1.5rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_18px_45px_rgba(4,27,56,0.06)]"
                >
                  <div className="mb-4 flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7F2EA] text-sm font-extrabold text-[#C99A3E]">
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <h3 className="font-serif text-2xl font-bold leading-tight text-[#082A55]">
                      {faq.question}
                    </h3>
                  </div>

                  <p className="text-sm leading-7 text-[#64748B] sm:text-base">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
            <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                  Still Have Questions?
                </p>

                <h3 className="font-serif text-3xl font-bold leading-tight text-[#082A55] sm:text-4xl">
                  Let’s Talk About Your Windows.
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#64748B] sm:text-base">
                  Send us your project details and we’ll help you plan the best
                  custom window treatment solution.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Link
                  href="/#appointment"
                  className="rounded-full bg-[#082A55] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.25)] transition hover:bg-[#041B38]"
                >
                  Request Free Quote
                </Link>

                <Link
                  href="/gallery"
                  className="rounded-full border border-[#082A55]/20 bg-[#F7F2EA] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white"
                >
                  View Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


    </main>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#E6E1D8] bg-[#F7F2EA] p-4">
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C99A3E]">
        {label}
      </p>

      <p className="mt-2 text-sm font-bold leading-6 text-[#082A55]">
        {value}
      </p>
    </div>
  );
}