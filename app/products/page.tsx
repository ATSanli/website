'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type CatalogCategory = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  imageUrl?: string | null;
  sortOrder?: number | null;
  isActive?: boolean;
};

const defaultCategories: CatalogCategory[] = [
  {
    id: 'default-blinds',
    name: 'Blinds',
    slug: 'blinds',
    description:
      'Custom blinds designed for privacy, light control, and everyday comfort.',
    imageUrl: '/images/hero-blinds-bg.png',
    sortOrder: 1,
  },
  {
    id: 'default-shades',
    name: 'Shades',
    slug: 'shades',
    description:
      'Premium roller, solar, blackout, cellular, and sheer shade solutions.',
    imageUrl: '/images/hero-blinds-bg.png',
    sortOrder: 2,
  },
  {
    id: 'default-curtains',
    name: 'Curtains',
    slug: 'curtains',
    description:
      'Elegant curtains tailored to your windows, interiors, and lifestyle.',
    imageUrl: '/images/hero-blinds-bg.png',
    sortOrder: 3,
  },
  {
    id: 'default-drapery',
    name: 'Drapery',
    slug: 'drapery',
    description:
      'Custom drapery for a soft, luxurious, and finished interior look.',
    imageUrl: '/images/hero-blinds-bg.png',
    sortOrder: 4,
  },
  {
    id: 'default-motorization',
    name: 'Motorization',
    slug: 'motorization',
    description:
      'Smart motorized window treatments controlled by remote, app, or automation.',
    imageUrl: '/images/hero-blinds-bg.png',
    sortOrder: 5,
  },
];

const getCategoryHref = (category: CatalogCategory) => {
  const slug = category.slug?.toLowerCase() || '';
  const name = category.name?.toLowerCase() || '';

  const key = `${name} ${slug}`;

  if (key.includes('blind')) return '/blinds';
  if (key.includes('shade')) return '/shades';
  if (key.includes('curtain')) return '/curtains';
  if (key.includes('drapery')) return '/drapery';
  if (key.includes('motorization') || key.includes('motorized')) {
    return '/motorization';
  }

  return `/products/${category.slug}`;
};

export default function ProductsPage() {
  const [categories, setCategories] =
    useState<CatalogCategory[]>(defaultCategories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/catalog');

        if (!res.ok) {
          throw new Error('Failed to fetch catalog.');
        }

        const data = await res.json();

        if (Array.isArray(data?.categories) && data.categories.length > 0) {
          const activeCategories = data.categories
            .filter((category: CatalogCategory) => category.isActive !== false)
            .sort((a: CatalogCategory, b: CatalogCategory) => {
              const orderA = a.sortOrder ?? 999;
              const orderB = b.sortOrder ?? 999;

              if (orderA !== orderB) return orderA - orderB;

              return a.name.localeCompare(b.name);
            });

          setCategories(activeCategories);
        }
      } catch {
        setCategories(defaultCategories);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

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
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.28em] text-[#C99A3E]">
              Our Products
            </p>

            <h1 className="font-serif text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:text-7xl">
              Custom Window Treatments for Every Home.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              Explore our custom blinds, shades, curtains, drapery, and
              motorized window treatment categories.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="relative py-16 lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#C99A3E]/10 blur-3xl" />
          <div className="absolute -right-32 bottom-10 h-[28rem] w-[28rem] rounded-full bg-[#082A55]/10 blur-3xl" />
        </div>

        <div className="container-max relative z-10">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
                Product Categories
              </p>

              <h2 className="max-w-3xl font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
                Choose the Right Solution.
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[#64748B]">
                These categories are managed from your admin catalog. Click a
                category to view its page.
              </p>
            </div>

            <a
              href="/#appointment"
              className="inline-flex items-center justify-center rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.25)] transition hover:bg-[#082A55]"
            >
              Book Free Consultation
            </a>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, index) => (
                <div
                  key={index}
                  className="h-[360px] animate-pulse rounded-[1.8rem] bg-white"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <Link
                  key={category.id}
                  href={getCategoryHref(category)}
                  className="group overflow-hidden rounded-[1.8rem] border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-2 hover:border-[#C99A3E]/50 hover:shadow-[0_28px_70px_rgba(4,27,56,0.16)]"
                >
                  <div className="relative h-64 overflow-hidden bg-[#041B38]">
                    <img
                      src={category.imageUrl || '/images/hero-blinds-bg.png'}
                      alt={category.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#041B38]/80 via-[#041B38]/15 to-transparent" />

                    <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#082A55] shadow-sm backdrop-blur">
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <div className="absolute bottom-5 left-5 right-5">
                      <h3 className="font-serif text-3xl font-bold leading-tight text-white">
                        {category.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="min-h-[72px] text-sm leading-6 text-[#64748B]">
                      {category.description ||
                        'Explore custom window treatment options designed for your home.'}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.12em] text-[#C99A3E]">
                      View Category
                      <span className="transition group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}