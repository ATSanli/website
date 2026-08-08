import { db } from '@/lib/db';
import Image from 'next/image';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Gallery | EBlindstore ',
  description:
    'Browse custom blinds, shades, curtains, drapery, and motorized window treatment inspiration from EBlindstore.',
};

export default async function GalleryPage() {
  const items = await db.galleryItem.findMany({
    where: {
      isActive: true,
      showInLandingGallery: false,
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
      title: true,
      category: true,
      imageUrl: true,
      sortOrder: true,
      isFeatured: true,
      showInLandingGallery: true,
    },
  });

  const featuredItems = items.filter((item) => item.isFeatured);
  const heroImage =
    featuredItems[0]?.imageUrl || items[0]?.imageUrl || '/images/hero-blinds-bg.png';

  return (
    <main className="min-h-screen bg-[#F7F2EA] pt-28">
      
      {/* Hero */}
      <section className="container-max pb-10">
        
        <div className="relative overflow-hidden rounded-[2.2rem] border border-[#E6E1D8] bg-[#041B38] shadow-[0_30px_90px_rgba(4,27,56,0.18)]">
          <div className="absolute inset-0">
            <Image
              src={heroImage}
              alt="EBlind Store Gallery"
              fill
              sizes="100vw"
              className="h-full w-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#041B38] via-[#041B38]/86 to-[#041B38]/35" />
          </div>

          <div className="relative z-10 max-w-3xl px-7 py-16 text-white md:px-10 lg:py-20">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.28em] text-[#C99A3E]">
              Gallery
            </p>

            <h1 className="font-serif text-4xl font-bold leading-tight tracking-[-0.04em] text-white md:text-6xl">
              Window Treatment Inspiration
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
              Browse custom blinds, shades, curtains, drapery, and motorized
              window treatment ideas for homes, restaurants, and commercial
              spaces.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#gallery-grid"
                className="inline-flex rounded-full bg-[#C99A3E] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-[#082A55]"
              >
                View Gallery
              </a>

              <a
                  href="/#appointment"
                  className="inline-flex rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur transition hover:bg-white hover:text-[#082A55]"
                >
                  Book Free Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section id="gallery-grid" className="container-max pb-16 " >
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              Our Work & Inspiration
            </p>

            <h2 className="mt-2 font-serif text-3xl font-bold tracking-[-0.03em] text-[#082A55] md:text-4xl">
              Explore Recent Looks
            </h2>
          </div>

          <p className="text-sm font-semibold text-[#64748B]">
            {items.length} gallery image{items.length === 1 ? '' : 's'}
          </p>
        </div>

        {items.length > 0 ? (
          <div className="columns-1 gap-6 space-y-6 md:columns-2 xl:columns-3">
            {items.map((item, index) => {
              const isTall = index % 5 === 1 || index % 5 === 4;

              return (
                <article
                  key={item.id}
                  className="group mb-6 break-inside-avoid overflow-hidden rounded-[1.8rem] border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(4,27,56,0.16)]"
                >
                  <div
                    className={`relative overflow-hidden bg-[#041B38] ${
                      isTall ? 'h-[420px]' : 'h-[300px]'
                    }`}
                  >
                    <Image
                      src={item.imageUrl || '/images/hero-blinds-bg.png'}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#041B38]/70 via-transparent to-transparent opacity-80" />

                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      {item.category && (
                        <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#082A55] backdrop-blur">
                          {item.category}
                        </span>
                      )}

                      {item.isFeatured && (
                        <span className="rounded-full bg-[#C99A3E] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="font-serif text-2xl font-bold leading-tight text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-[1.8rem] border border-dashed border-[#C99A3E]/50 bg-white p-10 text-center shadow-[0_18px_45px_rgba(4,27,56,0.08)]">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF8E9] text-2xl">
              🖼️
            </div>

            <h2 className="font-serif text-2xl font-bold text-[#082A55]">
              No gallery images added yet.
            </h2>

            <p className="mt-2 text-sm text-[#64748B]">
              Images added from the admin Gallery section will appear here.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
