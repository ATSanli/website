import Link from 'next/link';
import { db } from '@/lib/db';

type CatalogCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
};

type CatalogProduct = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
};

type CatalogCategoryPageProps = {
  slug: string;
  fallbackTitle?: string;
};

function humanizeSlug(value: string) {
  return value
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function findCatalogCategory(slug: string) {
  const normalizedSlug = slug.toLowerCase().trim();

  const exactMatch = await db.productCategory.findFirst({
    where: {
      isActive: true,
      slug: normalizedSlug,
    },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      imageUrl: true,
    },
  });

  if (exactMatch) {
    return exactMatch;
  }

  const prefixedMatch = await db.productCategory.findFirst({
    where: {
      isActive: true,
      slug: {
        startsWith: `${normalizedSlug}-`,
        mode: 'insensitive',
      },
    },
    orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      imageUrl: true,
    },
  });

  if (prefixedMatch) {
    return prefixedMatch;
  }

  const humanizedSlug = normalizeText(slugToHuman(normalizedSlug));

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
    },
  });

  return (
    categories.find(
      (category: { name: string }) =>
        normalizeText(category.name) === humanizedSlug
    ) || null
  );
}

function slugToHuman(value: string) {
  return value
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export default async function CatalogCategoryPage({
  slug,
  fallbackTitle,
}: CatalogCategoryPageProps) {
  let category: CatalogCategory | null = null;
  let products: CatalogProduct[] = [];

  try {
    category = (await findCatalogCategory(slug)) as CatalogCategory | null;

    if (category) {
      products = (await db.product.findMany({
        where: {
          isActive: true,
          categoryId: category.id,
        },
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          imageUrl: true,
          sortOrder: true,
        },
      })) as CatalogProduct[];
    }
  } catch (error) {
    console.error('Public catalog page error:', error);
    category = null;
    products = [];
  }

  const categoryTitle = category?.name || fallbackTitle || humanizeSlug(slug);
  const categoryDescription = category?.description || null;
  const hasCategory = Boolean(category);
  const hasProducts = products.length > 0;

  return (
    <div className="min-h-screen bg-[#F7F2EA] text-[#082A55]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute -right-24 top-40 h-96 w-96 rounded-full bg-[#082A55]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-white/50 blur-3xl" />
      </div>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8 lg:py-12">
        <section className="overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
          <div className="grid grid-cols-1 gap-8 p-6 md:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:p-10">
            <div className="space-y-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#C99A3E]">
                Premium Catalog
              </p>

              <div className="space-y-3">
                <h1 className="text-4xl font-bold tracking-[-0.04em] text-[#082A55] md:text-5xl">
                  {categoryTitle}
                </h1>

                <p className="max-w-2xl whitespace-pre-line text-base leading-8 text-[#64748B] md:text-lg">
                  {categoryDescription ||
                    'Explore premium products selected for this category and request a quote when you are ready.'}
                </p>
              </div>

              {!hasCategory && (
                <div className="rounded-[1.5rem] border border-[#E6E1D8] bg-[#F7F2EA] p-5">
                  <p className="text-sm font-semibold text-[#082A55]">
                    This category is not published yet.
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    Use the button below to book a consultation and we will help you choose the right solution.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/#appointment"
                  className="inline-flex items-center justify-center rounded-full bg-[#082A55] px-6 py-3 text-sm font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.20)] transition hover:-translate-y-0.5 hover:bg-[#041B38]"
                >
                  Book Consultation
                </Link>

                <Link
                  href="/#appointment"
                  className="inline-flex items-center justify-center rounded-full border border-[#E6E1D8] bg-white px-6 py-3 text-sm font-bold text-[#082A55] transition hover:border-[#C99A3E]/50 hover:bg-[#F7F2EA]"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#082A55]/10 via-transparent to-[#C99A3E]/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#041B38] shadow-[0_24px_70px_rgba(4,27,56,0.20)]">
                {category?.imageUrl ? (
                  <img
                    src={category.imageUrl}
                    alt={category.name}
                    className="h-[22rem] w-full object-cover md:h-[26rem]"
                  />
                ) : (
                  <div className="flex h-[22rem] items-center justify-center px-8 text-center md:h-[26rem]">
                    <div>
                      <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                        Eblindstore
                      </p>
                      <p className="mt-4 text-3xl font-bold leading-tight text-white">
                        {categoryTitle}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-white/70">
                        Premium window treatments tailored to your space.
                      </p>
                    </div>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041B38]/95 via-[#041B38]/55 to-transparent p-6 pt-16 text-white">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#C99A3E]">
                    Custom Made
                  </p>
                  <p className="mt-2 text-2xl font-bold tracking-[-0.03em]">
                    {categoryTitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10 space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#C99A3E]">
                Products
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#082A55]">
                {hasCategory ? `${categoryTitle} Collection` : 'Collection Preview'}
              </h2>
            </div>

            <Link
              href="/#appointment"
              className="hidden rounded-full border border-[#E6E1D8] bg-white px-5 py-2.5 text-sm font-bold text-[#082A55] transition hover:bg-[#F7F2EA] md:inline-flex"
            >
              Start Your Project
            </Link>
          </div>

          {hasCategory && !hasProducts && (
            <div className="rounded-[1.75rem] border border-dashed border-[#C99A3E]/40 bg-white p-8 text-center shadow-[0_16px_45px_rgba(4,27,56,0.06)]">
              <p className="text-lg font-bold text-[#082A55]">No products added yet.</p>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                This category is ready for products. Check back soon or book a consultation today.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-[1.75rem] border border-[#E6E1D8] bg-white shadow-[0_16px_45px_rgba(4,27,56,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(4,27,56,0.12)]"
              >
                <div className="relative h-64 overflow-hidden bg-[#F7F2EA]">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm font-semibold text-[#64748B]">
                      No image available
                    </div>
                  )}

                  <div className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#C99A3E] shadow-sm">
                    Featured Product
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  <div>
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-[#082A55]">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[#64748B]">
                      <span className="whitespace-pre-line">
                        {product.description || 'Premium product details will appear here.'}
                      </span>
                    </p>
                  </div>

                  <Link
                    href="/#appointment"
                    className="inline-flex items-center justify-center rounded-full bg-[#082A55] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.1em] text-white transition hover:bg-[#041B38]"
                  >
                    Get Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {!hasCategory && (
            <div className="rounded-[1.75rem] border border-[#E6E1D8] bg-white p-8 text-center shadow-[0_16px_45px_rgba(4,27,56,0.06)]">
              <p className="text-lg font-bold text-[#082A55]">{categoryTitle}</p>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                The catalog category is not available yet. Use the appointment button to request help.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
