'use client';

import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';


const googleReviewsUrl = 'https://share.google/MW7IOZzkAYFRDyzJ8';
const instagramUrl =
  'https://www.instagram.com/EBlindstorecom?igsh=NGE5b3gzbjdheWFq';

const businessPhone = '+13129989594';
const businessWhatsappUrl = 'https://wa.me/13129989594';
const setraWhatsappUrl = 'https://wa.me/905069843195';
const FacebookUrl = 'https://www.facebook.com/EBlindstorecom';

const services = [
  { label: 'Motorized Shades', href: '/products/motorized-shades-mr3vr9tp' },
  { label: 'Blackout Solutions', href: '/products/blackout-solutions-mr3zty34' },
  { label: 'Custom Drapery', href: '/products/custom-drapery-mr3xstue' },
  { label: 'Dual Shades', href: '/products/dual-shades-mr3z4ihr' },
  { label: 'Roller Shades', href: '/products/roller-shades-mr40e682' },
  { label: 'Solar & Screen Shades', href: '/products/solar-and-screen-shades-mr3yeb31' },
  { label: 'Design And Installation', href: '/contact' },
];

const company = [
  { label: 'Home', href: '/' },
  { label: 'Inspiration', href: '/gallery' },
  { label: 'Our Projects', href: '/our-projects' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Why Choose Us', href: '/aboutus' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
  { label: 'Blog', href: '/blog' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

const socialLinks = [
  {
    label: 'Google',
    href: googleReviewsUrl,
    icon: FcGoogle,
    className: 'hover:border-[#4285F4] hover:bg-white',
  },
  {
    label: 'Instagram',
    href: instagramUrl,
    icon: FaInstagram,
    className: 'hover:border-[#E4405F] hover:bg-[#E4405F]',
  },
  {
    label: 'WhatsApp',
    href: businessWhatsappUrl,
    icon: FaWhatsapp,
    className: 'hover:border-[#25D366] hover:bg-[#25D366]',
  },
  {
    label: 'Facebook',
    href: FacebookUrl,
    icon: FaFacebookF,
    className: 'hover:border-[#1877F2] hover:bg-[#1877F2]',
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#041B38] text-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#C99A3E]/15 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#0b4ea2]/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_35%)]" />
      </div>

      <div className="container-max relative z-10">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:py-16">
          {/* Brand */}
          <div>
            <div className="leading-none">
              <img
                src="/images/eblindstore-logo.png"
                alt="EBlindstore Chicago"
                className="h-11 w-auto object-contain sm:h-16"
              />
            </div>


            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              Premium window treatments with personalized service, custom
              measurements, and professional installation.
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

            {/* Social Media */}
            <div className="mt-7">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
                Follow & Contact & Social Media
              </p>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
                (Click to open in new tab)
              </p>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                      title={social.label}
                      className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-xl text-white transition hover:-translate-y-0.5 ${social.className}`}
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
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
                  href={`tel:${businessPhone}`}
                  className="font-semibold text-white transition hover:text-[#C99A3E]"
                >
                  {siteConfig.phone}
                </a>
              </div>

              <div>
                <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
                  WhatsApp
                </p>
                <a
                  href={businessWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white transition hover:text-[#25D366]"
                >
                  Start WhatsApp Chat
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
                  ILLINOIS / WISCONSIN / INDIANA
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
          </div>
        </div>

        {/* Our Partners */}
        <div className="rounded-[1.8rem] border border-white/10 bg-white/[0.06] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)] backdrop-blur">
          <div className="mb-6 text-center">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              Our Partners
            </p>

            <h3 className="font-serif text-2xl font-bold text-white sm:text-3xl">
              Trusted Brands We Work With
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
  {
    name: 'Somfy',
    image: '/images/partners/somfy.png',
    logoClass: 'max-h-20 scale-[2.2]',
  },
  {
    name: 'Coulisse',
    image: '/images/partners/coulisse.png',
    logoClass: 'max-h-20 scale-[2.1]',
  },
  {
    name: 'Carole Fabrics',
    image: '/images/partners/carolegabrics.png',
    logoClass: 'max-h-16 scale-100',
  },
].map((partner) => (
  <div
    key={partner.name}
    className="group flex h-28 items-center justify-center overflow-hidden rounded-[1.4rem] border border-white/10 bg-white px-6 shadow-[0_14px_35px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-1 hover:border-[#C99A3E]/60 hover:shadow-[0_22px_55px_rgba(0,0,0,0.20)]"
  >
    <img
      src={partner.image}
      alt={partner.name}
      className={`w-auto max-w-[220px] object-contain transition duration-300 group-hover:scale-[1.05] ${partner.logoClass}`}
    />
  </div>
))}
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
        {/* Left: Payment Logos */}
        <div className="flex w-full justify-center sm:w-auto sm:justify-start">
          <img
            src="/images/visa-mastercard.png"
            alt="Visa and Mastercard accepted"
            className="h-8 w-auto object-contain opacity-80"
          />
        </div>
        

        {/* Center: Copyright */}
        <p className="w-full text-center sm:w-auto">
          © {currentYear} {siteConfig.businessName || 'EBlindstore ILLINOIS / WISCONSIN / INDIANA'}.
          All rights reserved.
        </p>

        {/* Right: Designed by */}
        <div className="flex w-full flex-wrap items-center justify-center gap-2 sm:w-auto sm:justify-end">
          <span>Designed by</span>

          <a
            href={setraWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-extrabold uppercase tracking-[0.16em] text-[#C99A3E] transition hover:text-white"
          >
            SETRA
          </a>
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