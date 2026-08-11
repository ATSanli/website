import Link from 'next/link';
import { notFound } from 'next/navigation';

import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

type ProductCategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductCategoryPage({
  params,
}: ProductCategoryPageProps) {
  const { slug } = await params;

  const category = await db.productCategory.findUnique({
    where: {
      slug,
    },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      imageUrl: true,
      targetPage: true,
      products: {
        where: {
          isActive: true,
        },
        orderBy: [
          {
            sortOrder: 'asc',
          },
          {
            createdAt: 'desc',
          },
        ],
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          imageUrl: true,
          sortOrder: true,
        },
      },
    },
  });

  if (!category) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F7F2EA] pt-28">
      <section className="container-max pb-16">
        <div className="mb-10 overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px]">
            <div className="p-7 md:p-10">

              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Product Category
              </p>

              <h1 className="font-serif text-4xl font-bold tracking-[-0.04em] text-[#082A55] md:text-5xl">
                {category.name}
              </h1>

              {category.description && (
                <div className="mt-4 max-w-2xl space-y-4 text-base leading-7 text-[#64748B]">
                  {category.description
                    .replace(/\s+(?=What|Do|Can|How|Why|Where|Which|Who|When)/g, '\n')
                    .split('\n')
                    .map((line, index) => {
                      const text = line.trim();

                      if (!text) return null;

                      return (
                        <p key={index}>
                          {text}
                        </p>
                      );
                    })}
                  <a
                    href="/#appointment"
                    className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
                  >
                    Book Free Consultation →
                  </a>
                    
                </div>

                
              )
              
              }
              

              <div className="mt-6 flex flex-wrap gap-3">
                {category.targetPage && (
                  <Link
                    href={category.targetPage}
                    className="inline-flex rounded-full bg-[#082A55] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-[#C99A3E]"
                  >
                    View Main Website Page
                  </Link>
                )}


              </div>
            </div>

            <div className="relative min-h-[260px] bg-[#041B38]">
              <img
                src={category.imageUrl || '/images/hero-blinds-bg.png'}
                alt={category.name}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-[#041B38]/20" />
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              Category Products
            </p>

            <h2 className="mt-2 font-serif text-3xl font-bold tracking-[-0.03em] text-[#082A55]">
              {category.name} Collection
            </h2>

          </div>

          <p className="text-sm font-semibold text-[#64748B]">
            {category.products.length} active product
            {category.products.length === 1 ? '' : 's'}
          </p>
        </div>



        {category.products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {category.products.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-[1.6rem] border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(4,27,56,0.14)]"
              >
                <div className="relative h-64 overflow-hidden bg-[#041B38]">
                  <img
                    src={product.imageUrl || '/images/hero-blinds-bg.png'}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />

                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#082A55]">
                    Order {product.sortOrder ?? 0}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-[#082A55]">
                    {product.name}
                  </h3>

                  {product.description && (
                    <p className="mt-3 whitespace-pre-line text-sm leading-6 text-[#64748B]">
                      {product.description}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-[1.6rem] border border-dashed border-[#C99A3E]/50 bg-white p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF8E9] text-2xl">
              🪟
            </div>

            <h2 className="font-serif text-2xl font-bold text-[#082A55]">
              No products added yet.
            </h2>

            <p className="mt-2 text-sm text-[#64748B]">
              Products added under this category in the admin catalog will appear here.
            </p>

            <Link
              href="/admin/catalog"
              className="mt-6 inline-flex rounded-full bg-[#C99A3E] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-[#082A55]"
            >
              Add Products
            </Link>
          </div>
        )}

        
      </section>
    </main>
  );
}