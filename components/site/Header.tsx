'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { siteConfig, navigation } from '@/lib/config';

type CatalogCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
};

const excludedNavigationLabels = new Set([
  'Blinds',
  'Shades',
  'Curtains',
  'Drapery',
  'Motorization',
]);

function getCategoryHref(category: { slug: string; name: string }) {
  const slug = category.slug.toLowerCase();

  if (slug === 'blinds' || slug.startsWith('blinds-')) return '/blinds';
  if (slug === 'shades' || slug.startsWith('shades-')) return '/shades';
  if (slug === 'curtains' || slug.startsWith('curtains-')) return '/curtains';
  if (slug === 'drapery' || slug.startsWith('drapery-')) return '/drapery';
  if (slug === 'motorization' || slug.startsWith('motorization-')) {
    return '/motorization';
  }

  return `/products/${category.slug}`;
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [categories, setCategories] = useState<CatalogCategory[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(false);
  const productsMenuRef = useRef<HTMLDivElement>(null);

  const publicNavigation = navigation.filter(
    (item) => !excludedNavigationLabels.has(item.label)
  );

  useEffect(() => {
    const controller = new AbortController();

    const loadCategories = async () => {
      setCatalogLoading(true);

      try {
        const response = await fetch('/api/catalog', {
          cache: 'no-store',
          signal: controller.signal,
        });

        const payload = (await response.json()) as {
          categories?: CatalogCategory[];
        };

        setCategories(Array.isArray(payload.categories) ? payload.categories : []);
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          setCategories([]);
        }
      } finally {
        setCatalogLoading(false);
      }
    };

    loadCategories();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: Event) => {
      if (
        productsMenuRef.current &&
        !productsMenuRef.current.contains(event.target as Node)
      ) {
        setIsProductsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);

    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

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
            <div ref={productsMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setIsProductsOpen((value) => !value)}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-[#334155] transition duration-300 hover:bg-[#F7F2EA] hover:text-[#082A55]"
                aria-expanded={isProductsOpen}
                aria-haspopup="menu"
              >
                Our Products
                <svg
                  className={`h-4 w-4 transition-transform ${isProductsOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                className={`absolute left-0 top-full z-20 mt-3 w-[18rem] overflow-hidden rounded-[1.5rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.12)] transition-all duration-200 ${
                  isProductsOpen
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none -translate-y-2 opacity-0'
                }`}
              >
                <div className="border-b border-[#E6E1D8] bg-[#F7F2EA] px-4 py-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                    Shop by Category
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#082A55]">
                    Our Products
                  </p>
                </div>

                <div className="max-h-[24rem] overflow-y-auto p-2">
                  {catalogLoading ? (
                    <p className="px-3 py-4 text-sm text-[#64748B]">
                      Loading categories...
                    </p>
                  ) : categories.length > 0 ? (
                    categories.map((category) => (
                      <Link
                        key={category.id}
                        href={getCategoryHref(category)}
                        className="block rounded-2xl px-3 py-3 text-sm font-semibold text-[#082A55] transition hover:bg-[#F7F2EA]"
                        onClick={() => setIsProductsOpen(false)}
                      >
                        {category.name}
                      </Link>
                    ))
                  ) : (
                    <p className="px-3 py-4 text-sm text-[#64748B]">
                      No products available.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {publicNavigation.map((item) => (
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
            <div className="mb-4 rounded-[1.25rem] border border-[#E6E1D8] bg-[#F7F2EA] p-4">
              <button
                type="button"
                onClick={() => setIsProductsOpen((value) => !value)}
                className="flex w-full items-center justify-between gap-3 text-left text-sm font-bold text-[#082A55]"
                aria-expanded={isProductsOpen}
              >
                <span>Our Products</span>
                <svg
                  className={`h-4 w-4 transition-transform ${isProductsOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                className={`grid overflow-hidden transition-all duration-300 ${
                  isProductsOpen
                    ? 'mt-3 grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  {catalogLoading ? (
                    <p className="px-1 py-2 text-sm text-[#64748B]">
                      Loading categories...
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                      {categories.map((category) => (
                        <Link
                          key={category.id}
                          href={getCategoryHref(category)}
                          className="rounded-2xl px-4 py-3 text-sm font-semibold text-[#082A55] transition hover:bg-white"
                          onClick={() => {
                            setIsProductsOpen(false);
                            setIsMenuOpen(false);
                          }}
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <nav className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {publicNavigation.map((item) => (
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