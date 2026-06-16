'use client';

import { useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { siteConfig, navigation } from '@/lib/config';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handlePhoneClick = (event?: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    event?.preventDefault();
    window.location.href = `tel:${siteConfig.phone}`;
  };

  const scrollToAppointment = () => {
    setIsMenuOpen(false);

    const element = document.getElementById('appointment');
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6E1D8]/80 bg-white/88 shadow-[0_10px_35px_rgba(4,27,56,0.06)] backdrop-blur-xl">
      <div className="container-max">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#082A55] to-[#041B38] font-serif text-xl font-bold text-white shadow-[0_14px_30px_rgba(8,42,85,0.22)] transition duration-300 group-hover:scale-105">
              E
            </div>

            <div className="leading-none">
              <p className="font-serif text-2xl font-bold tracking-[-0.03em] text-[#082A55]">
                EBlind<span className="text-[#C99A3E]">.</span>
              </p>

              <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Chicago
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 xl:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-bold text-[#334155] transition duration-300 hover:bg-[#F7F2EA] hover:text-[#082A55]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={handlePhoneClick}
              className="group hidden items-center gap-3 rounded-full border border-[#E6E1D8] bg-white px-4 py-2.5 text-sm font-bold text-[#082A55] shadow-sm transition duration-300 hover:border-[#C99A3E]/60 hover:bg-[#F7F2EA] lg:flex"
              title="Call us"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F2EA] text-sm transition group-hover:bg-[#082A55] group-hover:text-white">
                📞
              </span>
              <span>{siteConfig.phone}</span>
            </button>

            <button
              type="button"
              onClick={scrollToAppointment}
              className="rounded-full bg-[#082A55] px-6 py-3 text-sm font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.20)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#041B38] hover:shadow-[0_20px_45px_rgba(8,42,85,0.28)]"
            >
              {siteConfig.primaryCTA}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E1D8] bg-white text-[#082A55] shadow-sm transition hover:bg-[#F7F2EA] xl:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isMenuOpen
                    ? 'M6 18L18 6M6 6l12 12'
                    : 'M4 7h16M4 12h16M4 17h16'
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile / Tablet Menu */}
        <div
          className={`xl:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? 'max-h-[720px] pb-5 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="rounded-[1.5rem] border border-[#E6E1D8] bg-white p-4 shadow-[0_24px_70px_rgba(4,27,56,0.12)]">
            <nav className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-sm font-bold text-[#082A55] transition hover:bg-[#F7F2EA]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#E6E1D8] pt-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={(event) => {
                  handlePhoneClick(event);
                  setIsMenuOpen(false);
                }}
                className="rounded-full border border-[#082A55]/15 bg-[#F7F2EA] px-5 py-3 text-sm font-bold text-[#082A55] transition hover:bg-[#082A55] hover:text-white"
              >
                📞 {siteConfig.phone}
              </button>

              <button
                type="button"
                onClick={scrollToAppointment}
                className="rounded-full bg-[#082A55] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.20)] transition hover:bg-[#041B38]"
              >
                {siteConfig.primaryCTA}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#64748B]">
              <span>Free Quote</span>
              <span className="h-1 w-1 rounded-full bg-[#C99A3E]" />
              <span>Custom Fit</span>
              <span className="h-1 w-1 rounded-full bg-[#C99A3E]" />
              <span>Chicago Service</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}