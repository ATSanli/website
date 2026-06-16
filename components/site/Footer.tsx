'use client';

import Link from 'next/link';
import { siteConfig } from '@/lib/config';

const services = [
  { label: 'Blinds', href: '/blinds' },
  { label: 'Shades', href: '/shades' },
  { label: 'Curtains', href: '/curtains' },
  { label: 'Drapery', href: '/drapery' },
  { label: 'Motorization', href: '/motorization' },
  { label: 'Installation', href: '/contact' },
];

const company = [
  { label: 'Home', href: '/' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Service Areas', href: '#service-areas' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToAppointment = () => {
    const element = document.getElementById('appointment');
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#041B38] text-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#C99A3E]/15 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#0b4ea2]/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_35%)]" />
      </div>

      <div className="container-max relative z-10">
        {/* Top CTA Strip */}
        <div className="border-b border-white/10 py-10">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-[#C99A3E]">
                Free In-Home Consultation
              </p>

              <h2 className="font-serif text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                Ready to Upgrade Your Windows?
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
                Book a free consultation for custom blinds, shades, curtains,
                drapery, and motorized window treatments in Chicago.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <button
                type="button"
                onClick={scrollToAppointment}
                className="rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
              >
                Book Free Consultation
              </button>

              <a
                href={`tel:${siteConfig.phone}`}
                className="rounded-full border border-white/15 bg-white/10 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:py-16">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C99A3E] font-serif text-xl font-bold text-white shadow-[0_14px_30px_rgba(201,154,62,0.25)]">
                E
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold leading-none text-white">
                  {siteConfig.brandName || 'EBlind Store'}
                </h3>

                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-[#C99A3E]">
                  Chicago
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              Premium window treatments with personalized service, custom
              measurements, and professional installation in Chicago and nearby
              suburbs.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {['Free Quote', 'Custom Fit', 'Local Service'].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Services */}
          <FooterColumn title="Services" links={services} />

          {/* Company */}
          <FooterColumn title="Company" links={company} />

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#C99A3E]">
              Contact
            </h4>

            <div className="space-y-5">
              <div>
                <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
                  Phone
                </p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="font-semibold text-white transition hover:text-[#C99A3E]"
                >
                  {siteConfig.phone}
                </a>
              </div>

              <div>
                <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
                  Email
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-semibold text-white transition hover:text-[#C99A3E]"
                >
                  {siteConfig.email}
                </a>
              </div>

              <div>
                <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
                  Service Area
                </p>
                <p className="font-semibold text-white">
                  Chicago & Nearby Suburbs
                </p>
              </div>

              {siteConfig.address && (
                <div>
                  <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
                    Location
                  </p>
                  <p className="text-sm leading-6 text-white/70">
                    {siteConfig.address}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex gap-3">
              {['f', 'ig', 'in'].map((social) => (
                <span
                  key={social}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-xs font-bold uppercase text-white transition hover:border-[#C99A3E] hover:bg-[#C99A3E]"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Hours */}
        <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.06] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.15)] backdrop-blur">
          <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C99A3E]">
                Mon – Sat
              </p>
              <p className="mt-1 text-sm font-semibold text-white/80">
                9:00 AM – 6:00 PM
              </p>
            </div>

            <div className="border-y border-white/10 py-4 sm:border-x sm:border-y-0 sm:py-0">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C99A3E]">
                Sunday
              </p>
              <p className="mt-1 text-sm font-semibold text-white/80">
                By Appointment
              </p>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C99A3E]">
                Response Time
              </p>
              <p className="mt-1 text-sm font-semibold text-white/80">
                Usually Within 1 Business Day
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-center text-xs text-white/50 sm:flex-row">
          <p>
            © {currentYear} {siteConfig.businessName || 'EBlind Store Chicago'}.
            All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#C99A3E]">
        {title}
      </h4>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm font-medium text-white/65 transition hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}