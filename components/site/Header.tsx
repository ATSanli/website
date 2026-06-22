'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';

type CatalogCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number | null;
};

type PrimaryNavigationItem = {
  label: string;
  href: string;
};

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

function compareCatalogCategories(a: CatalogCategory, b: CatalogCategory) {
  const aSortOrder = a.sortOrder ?? Number.POSITIVE_INFINITY;
  const bSortOrder = b.sortOrder ?? Number.POSITIVE_INFINITY;

  if (aSortOrder !== bSortOrder) {
    return aSortOrder - bSortOrder;
  }

  return a.name.localeCompare(b.name, undefined, {
    sensitivity: 'base',
    numeric: true,
  });
}

function cleanPhoneNumber(phone: string) {
  return phone.replace(/[^\d+]/g, '');
}

const defaultCategories: CatalogCategory[] = [
  {
    id: 'blinds',
    name: 'Blinds',
    slug: 'blinds',
    description: null,
    imageUrl: null,
    sortOrder: 1,
  },
  {
    id: 'shades',
    name: 'Shades',
    slug: 'shades',
    description: null,
    imageUrl: null,
    sortOrder: 2,
  },
  {
    id: 'curtains',
    name: 'Curtains',
    slug: 'curtains',
    description: null,
    imageUrl: null,
    sortOrder: 3,
  },
  {
    id: 'drapery',
    name: 'Drapery',
    slug: 'drapery',
    description: null,
    imageUrl: null,
    sortOrder: 4,
  },
  {
    id: 'motorization',
    name: 'Motorization',
    slug: 'motorization',
    description: null,
    imageUrl: null,
    sortOrder: 5,
  },
];

const primaryNavigation: PrimaryNavigationItem[] = [
  { label: 'Inspiration', href: '/inspiration' },
  { label: 'Our Projects', href: '/gallery' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'About Us', href: '/aboutus' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [categories, setCategories] = useState<CatalogCategory[]>(defaultCategories);
  const [catalogLoading, setCatalogLoading] = useState(false);
  const [hasLoadedCatalog, setHasLoadedCatalog] = useState(false);

  const productsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: Event) => {
      if (
        productsMenuRef.current &&
        !productsMenuRef.current.contains(event.target as Node)
      ) {
        setIsProductsOpen(false);
      }
    };
 
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsProductsOpen(false);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const loadCategories = async () => {
    if (hasLoadedCatalog || catalogLoading) return;

    setCatalogLoading(true);

    try {
      const response = await fetch('/api/catalog');
      const payload = (await response.json()) as {
        categories?: CatalogCategory[];
      };

      if (Array.isArray(payload.categories) && payload.categories.length > 0) {
        setCategories([...payload.categories].sort(compareCatalogCategories));
      } else {
        setCategories(defaultCategories);
      }
    } catch {
      setCategories(defaultCategories);
    } finally {
      setCatalogLoading(false);
      setHasLoadedCatalog(true);
    }
  };

  const toggleProducts = async () => {
    const nextValue = !isProductsOpen;
    setIsProductsOpen(nextValue);

    if (nextValue) {
      await loadCategories();
    }
  };

  const handlePhoneClick = (
    event?: MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => {
    event?.preventDefault();

    window.location.href = `tel:${cleanPhoneNumber(siteConfig.phone)}`;
  };

  const phoneHref = `tel:${cleanPhoneNumber(siteConfig.phone)}`;

  const scrollToAppointment = () => {
    setIsMenuOpen(false);
    setIsProductsOpen(false);

    const element = document.getElementById('appointment');

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    window.location.href = '/#appointment';
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/85 shadow-[0_12px_40px_rgba(4,27,56,0.08)] backdrop-blur-2xl">
      <div className="container-max">
        <div className="flex h-20 items-center justify-between gap-4 lg:h-24">
          <Link
            href="/"
            className="group flex items-center gap-3"
            onClick={() => {
              setIsMenuOpen(false);
              setIsProductsOpen(false);
            }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#082A55] via-[#062347] to-[#041B38] font-serif text-xl font-bold text-white shadow-[0_14px_32px_rgba(8,42,85,0.24)] transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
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
                onClick={toggleProducts}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold transition duration-300 ${
                  isProductsOpen
                    ? 'bg-[#082A55] text-white shadow-[0_14px_30px_rgba(8,42,85,0.18)]'
                    : 'text-[#334155] hover:bg-[#F7F2EA] hover:text-[#082A55]'
                }`}
                aria-expanded={isProductsOpen}
                aria-haspopup="menu"
              >
                Products
                <svg
                  className={`h-4 w-4 transition-transform ${
                    isProductsOpen ? 'rotate-180' : ''
                  }`}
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
                className={`absolute left-0 top-full z-20 mt-4 w-[21rem] overflow-hidden rounded-[1.6rem] border border-[#E6E1D8] bg-white shadow-[0_30px_80px_rgba(4,27,56,0.16)] transition-all duration-200 ${
                  isProductsOpen
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none -translate-y-2 opacity-0'
                }`}
              >
                <div className="relative overflow-hidden bg-gradient-to-br from-[#082A55] via-[#062347] to-[#041B38] px-5 py-5 text-white">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-[#C99A3E]/20 blur-2xl" />

                  <p className="relative text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                    Shop by Category
                  </p>

                  <p className="relative mt-1 font-serif text-2xl font-bold leading-tight text-white">
                    Custom Window Treatments
                  </p>
                </div>

                <div className="max-h-[24rem] overflow-y-auto p-2">
                  {catalogLoading ? (
                    <p className="px-3 py-4 text-sm text-[#64748B]">
                      Loading categories...
                    </p>
                  ) : (
                    categories.map((category) => (
                      <Link
                        key={category.id}
                        href={getCategoryHref(category)}
                        className="group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold text-[#082A55] transition hover:bg-[#F7F2EA]"
                        onClick={() => setIsProductsOpen(false)}
                      >
                        <span>{category.name}</span>
                        <span className="text-[#C99A3E] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">
                          →
                        </span>
                      </Link>
                    ))
                  )}
                </div>

                <div className="border-t border-[#E6E1D8] bg-[#F7F2EA]/70 p-3">
                  <Link
                    href="/products"
                    className="flex items-center justify-center rounded-full bg-white px-4 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#082A55] transition hover:bg-[#082A55] hover:text-white"
                    onClick={() => setIsProductsOpen(false)}
                  >
                    View All Products
                  </Link>
                </div>
              </div>
            </div>

            {primaryNavigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-extrabold text-[#334155] transition duration-300 hover:bg-[#F7F2EA] hover:text-[#082A55]"
                onClick={() => {
                  setIsProductsOpen(false);
                  setIsMenuOpen(false);
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={scrollToAppointment}
              className="rounded-full bg-[#C99A3E] px-6 py-3 text-sm font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#082A55] hover:shadow-[0_20px_45px_rgba(8,42,85,0.28)]"
            >
              Free Consultation
            </button>

            <a
              href={phoneHref}
              onClick={handlePhoneClick}
              className="group inline-flex items-center gap-3 rounded-full border border-[#E6E1D8] bg-white px-4 py-2.5 text-sm font-bold text-[#082A55] shadow-sm transition duration-300 hover:border-[#C99A3E]/60 hover:bg-[#F7F2EA]"
              title="Call us"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F2EA] text-sm transition group-hover:bg-[#082A55] group-hover:text-white">
                📞
              </span>
              <span>{siteConfig.phone}</span>
            </a>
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
          className={`overflow-hidden transition-all duration-300 xl:hidden ${
            isMenuOpen ? 'max-h-[760px] pb-5 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="rounded-[1.5rem] border border-[#E6E1D8] bg-white p-4 shadow-[0_24px_70px_rgba(4,27,56,0.12)]">
            <div className="mb-4 rounded-[1.25rem] border border-[#E6E1D8] bg-[#F7F2EA] p-4">
              <button
                type="button"
                onClick={toggleProducts}
                className="flex w-full items-center justify-between gap-3 text-left text-sm font-extrabold text-[#082A55]"
                aria-expanded={isProductsOpen}
              >
                <span>Products</span>
                <svg
                  className={`h-4 w-4 transition-transform ${
                    isProductsOpen ? 'rotate-180' : ''
                  }`}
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

                      <Link
                        href="/products"
                        className="rounded-2xl px-4 py-3 text-sm font-extrabold text-[#C99A3E] transition hover:bg-white"
                        onClick={() => {
                          setIsProductsOpen(false);
                          setIsMenuOpen(false);
                        }}
                      >
                        View All Products →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="grid gap-2">
              {primaryNavigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-sm font-bold text-[#082A55] transition hover:bg-[#F7F2EA]"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsProductsOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={scrollToAppointment}
                className="mt-2 rounded-full bg-[#C99A3E] px-5 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.22)]"
              >
                Free Consultation
              </button>

              <a
                href={phoneHref}
                onClick={handlePhoneClick}
                className="mt-2 rounded-2xl border border-[#E6E1D8] bg-white px-4 py-3 text-left text-sm font-bold text-[#082A55]"
              >
                📞 {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}