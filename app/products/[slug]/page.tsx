import Link from 'next/link';
import { db } from '@/lib/db';
import { siteConfig } from '@/lib/config';

export const revalidate = 60;

type CategoryItem = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
  _count?: {
    products: number;
  };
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

async function getCategories(): Promise<CategoryItem[]> {
  try {
    const categories = await db.productCategory.findMany({
      where: {
        isActive: true,
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        imageUrl: true,
        sortOrder: true,
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    return categories;
  } catch (error) {
    console.error('Products page categories fallback:', error);

    return Object.entries(siteConfig.products).map(([key, product], index) => ({
      id: key,
      name: product.name,
      slug: key,
      description: product.description,
      imageUrl: null,
      sortOrder: index,
      _count: {
        products: 0,
      },
    }));
  }
}

export default async function ProductsPage() {
  const categories = await getCategories();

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
              Our Products
            </p>

            <h1 className="font-serif text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              Custom Window Treatments
              <br className="hidden sm:block" /> for Every Room.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              Explore blinds, shades, curtains, drapery, motorization and all
              product categories managed from the admin catalog.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#appointment"
                className="rounded-full bg-[#C99A3E] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
              >
                Request Free Quote
              </Link>

              <Link
                href="/gallery"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
              >
                View Gallery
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
                Product Categories
              </p>

              <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
                Browse Our Collections
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
                Active categories added from the admin catalog appear here
                automatically.
              </p>
            </div>

            <Link
              href="/#appointment"
              className="rounded-full bg-[#082A55] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#041B38]"
            >
              Book Consultation
            </Link>
          </div>

          {categories.length === 0 ? (
            <div className="rounded-[2rem] border border-[#E6E1D8] bg-white p-10 text-center shadow-[0_18px_50px_rgba(4,27,56,0.08)]">
              <h3 className="text-2xl font-bold text-[#082A55]">
                No product categories yet.
              </h3>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#64748B]">
                Add categories from Admin → Catalog Management. Active
                categories will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={getCategoryHref(category)}
                  className="group overflow-hidden rounded-[1.6rem] border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(4,27,56,0.16)]"
                >
                  <div className="h-72 overflow-hidden bg-[#F7F2EA]">
                    {category.imageUrl ? (
                      <img
                        src={category.imageUrl}
                        alt={category.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#F7F2EA] text-5xl">
                        🪟
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="mb-3 inline-flex rounded-full bg-[#F7F2EA] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#C99A3E]">
                      {category._count?.products || 0} Products
                    </div>

                    <h3 className="font-serif text-2xl font-bold leading-tight text-[#082A55]">
                      {category.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#64748B]">
                      {category.description ||
                        'Explore custom window treatment options for your home.'}
                    </p>

                    <span className="mt-5 inline-flex rounded-full bg-[#082A55] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-white transition group-hover:bg-[#041B38]">
                      View Products
                    </span>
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