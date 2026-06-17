import Link from 'next/link';
import AppointmentForm from '@/components/site/AppointmentForm';
import Footer from '@/components/site/Footer';
import { siteConfig } from '@/lib/config';

export const revalidate = 3600;

const contactItems = [
  {
    label: 'Call Us',
    title: siteConfig.phone,
    description: 'Speak directly with our window treatment team.',
    href: `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`,
    icon: '☎️',
  },
  {
    label: 'Free Consultation',
    title: 'Book an Appointment',
    description: 'Schedule a free in-home or virtual consultation.',
    href: '/#appointment',
    icon: '📅',
  },
  {
    label: 'Service Area',
    title: 'Chicago & Nearby Areas',
    description: 'Custom blinds, shades, curtains and drapery services.',
    href: '/#service-areas',
    icon: '📍',
  },
];

const reasons = [
  'Free window treatment consultation',
  'Custom measurements and expert guidance',
  'Blinds, shades, curtains, drapery and motorization',
  'Professional installation support',
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F7F2EA]">
      <section className="relative overflow-hidden bg-[#041B38] py-16 text-white lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#C99A3E]/20 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#0b4ea2]/20 blur-3xl" />
        </div>

        <div className="container-max relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
                Contact EBlind Store
              </p>

              <h1 className="font-serif text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl text-[#FFFFFF]">
                Let’s Design Your
                <br className="hidden sm:block" /> Perfect Window Treatments.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                Contact us for custom blinds, shades, curtains, drapery and
                motorized window treatment solutions in Chicago and nearby
                areas.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
                  className="rounded-full bg-[#C99A3E] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
                >
                  Call Now
                </a>

                <a
                  href="#contact-form"
                  className="rounded-full border border-white/20 bg-white/10 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
                >
                  Request Free Quote
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.25)] backdrop-blur">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                  Why Contact Us?
                </p>

                <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-white">
                  Expert Help From Selection to Installation.
                </h2>

                <div className="mt-6 space-y-3">
                  {reasons.map((reason) => (
                    <div
                      key={reason}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/10 p-4"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C99A3E] text-xs font-bold text-white">
                        ✓
                      </span>

                      <p className="text-sm font-medium leading-6 text-white/80">
                        {reason}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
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
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
              Get In Touch
            </p>

            <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
              We’re Ready to Help
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
              Choose the easiest way to reach us or fill out the quote form
              below. Our team will contact you as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group rounded-[1.6rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(4,27,56,0.16)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F2EA] text-2xl transition group-hover:bg-[#082A55]">
                  <span className="transition group-hover:scale-110">
                    {item.icon}
                  </span>
                </div>

                <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                  {item.label}
                </p>

                <h3 className="mt-2 text-xl font-bold text-[#082A55]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64748B]">
                  {item.description}
                </p>
              </a>
            ))}
          </div>

          <div
            id="contact-form"
            className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
          >
            <div className="rounded-[2rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_24px_70px_rgba(4,27,56,0.10)] sm:p-8">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Contact Details
              </p>

              <h2 className="font-serif text-3xl font-bold leading-tight text-[#082A55] sm:text-4xl">
                Tell Us About Your Windows.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#64748B]">
                Share your contact information, address and project notes. We’ll
                help you choose the right product and schedule your consultation.
              </p>

              <div className="mt-7 space-y-4">
                <InfoRow label="Phone" value={siteConfig.phone} />
                <InfoRow label="Services" value="Blinds, Shades, Curtains, Drapery, Motorization" />
                <InfoRow label="Area" value="Chicago and nearby service areas" />
                <InfoRow label="Consultation" value="Free quote request and appointment scheduling" />
              </div>

              <div className="mt-8 rounded-[1.5rem] border border-[#E6E1D8] bg-[#F7F2EA] p-5">
                <p className="text-sm font-bold text-[#082A55]">
                  Need a faster response?
                </p>

                <p className="mt-2 text-sm leading-6 text-[#64748B]">
                  Call us directly and our team will help you with product
                  options, measurements and appointment availability.
                </p>

                <a
                  href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
                  className="mt-5 inline-flex rounded-full bg-[#082A55] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-white transition hover:bg-[#041B38]"
                >
                  Call {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#E6E1D8] bg-white p-5 shadow-[0_24px_70px_rgba(4,27,56,0.10)] sm:p-6">
              <div className="mb-5">
                <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                  Free Quote Form
                </p>

                <h2 className="font-serif text-3xl font-bold text-[#082A55]">
                  Request a Consultation
                </h2>
              </div>

              <AppointmentForm
                variant="full"
                submitLabel="Request Free Quote"
              />
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
            <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                  Explore Before You Book
                </p>

                <h3 className="font-serif text-3xl font-bold leading-tight text-[#082A55] sm:text-4xl">
                  See Our Recent Projects.
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#64748B] sm:text-base">
                  Browse completed window treatment installations and get
                  inspired for your own home.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Link
                  href="/gallery"
                  className="rounded-full bg-[#082A55] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.25)] transition hover:bg-[#041B38]"
                >
                  View Gallery
                </Link>

                <Link
                  href="/"
                  className="rounded-full border border-[#082A55]/20 bg-[#F7F2EA] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white"
                >
                  Return Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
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