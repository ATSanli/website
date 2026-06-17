'use client';

import { useEffect, useState } from 'react';
import CurtainShowcase from '@/components/site/CurtainShowcase';
import { getFeaturedGallery } from '@/data/gallery';

type GalleryItem = {
  id: string;
  title: string;
  category?: string | null;
  imageUrl: string;
};

export default function GalleryPreview() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch('/api/gallery?featured=1&limit=6', {
          cache: 'no-store',
        });

        if (!res.ok) {
          throw new Error('Failed to fetch gallery.');
        }

        const data = await res.json();

        if (Array.isArray(data?.items) && data.items.length > 0) {
          setItems(data.items);
          return;
        }

        const fallback = getFeaturedGallery(6).map((item, index) => ({
          id: item.id || `fallback-${index}`,
          title: item.title,
          category: 'Window Treatment',
          imageUrl: item.imageUrl,
        }));

        setItems(fallback);
      } catch {
        const fallback = getFeaturedGallery(6).map((item, index) => ({
          id: item.id || `fallback-${index}`,
          title: item.title,
          category: 'Window Treatment',
          imageUrl: item.imageUrl,
        }));

        setItems(fallback);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  return (
    <>
      <section
        id="gallery"
        className="relative overflow-hidden bg-white py-16 lg:py-24"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-28 top-20 h-80 w-80 rounded-full bg-[#C99A3E]/10 blur-3xl" />
          <div className="absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-[#082A55]/10 blur-3xl" />
        </div>

        <div className="container-max relative z-10">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
              Project Gallery
            </p>

            <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
              Beautiful Window Treatments
              <br className="hidden sm:block" /> Installed in Chicago Homes
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#64748B]">
              Explore recent custom blinds, shades, curtains, and drapery
              projects installed for homeowners across Chicago and nearby areas.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, index) => (
                <div
                  key={index}
                  className="h-80 animate-pulse rounded-[1.6rem] bg-[#F7F2EA]"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => (
                <article
                  key={item.id}
                  className={`group relative overflow-hidden rounded-[1.6rem] border border-[#E6E1D8] bg-[#F7F2EA] shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(4,27,56,0.16)] ${
                    index === 0 ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className={`${index === 0 ? 'h-[420px]' : 'h-80'} relative`}>
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#041B38]/80 via-[#041B38]/15 to-transparent opacity-90" />

                    <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#082A55] shadow-sm backdrop-blur">
                      {item.category || 'Window Treatment'}
                    </div>

                    <div className="absolute bottom-5 left-5 right-5">
                      <h3 className="font-serif text-2xl font-bold leading-tight text-white">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-white/75">
                        Custom project #{String(index + 1).padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#F7F2EA] shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
            <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                  Inspired by these projects?
                </p>

                <h3 className="font-serif text-3xl font-bold leading-tight text-[#082A55] sm:text-4xl">
                  Let’s Design Yours Next.
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#64748B] sm:text-base">
                  Book a free consultation and discover the right window
                  treatment solution for your home.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href="#appointment"
                  className="rounded-full bg-[#082A55] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.25)] transition hover:bg-[#041B38]"
                >
                  Book Free Consultation
                </a>

                <a
                  href="/gallery"
                  className="rounded-full border border-[#082A55]/20 bg-white px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white"
                >
                  View Full Gallery
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}