'use client';

import { useEffect, useRef, useState } from 'react';

type GalleryItem = {
  id: string;
  title: string;
  category?: string | null;
  imageUrl?: string | null;
  cloudinaryPublicId?: string | null;
  sortOrder: number;
  isFeatured: boolean;
  isActive: boolean;
};

type SolutionItem = {
  number: string;
  title: string;
  icon: string;
  description: string;
  recommended: string;
};

const solutions: SolutionItem[] = [
  {
    number: '01',
    title: 'Motorization',
    icon: '▣',
    description:
      'Control your shades effortlessly from your phone, remote, or smart home system.',
    recommended: 'Motorized Roller Shades, Blackout Shades, Drapery Tracks',
  },
  {
    number: '02',
    title: 'Privacy',
    icon: '▤',
    description:
      'Enjoy natural light while keeping your home private and comfortable.',
    recommended: 'Light Filtering Shades, Dual Shades, Drapery',
  },
  {
    number: '03',
    title: 'Better Sleep',
    icon: '☾',
    description:
      'Block unwanted light and enjoy deeper, more restful sleep every night.',
    recommended: 'Blackout Shades, Honeycomb Shades, Drapery',
  },
  {
    number: '04',
    title: 'Glare Control',
    icon: '☼',
    description:
      'Reduce harsh glare on screens and surfaces without losing your view.',
    recommended: 'Solar Shades, Sheer Shades, Roller Shades',
  },
  {
    number: '05',
    title: 'Energy Efficiency',
    icon: '⌂',
    description:
      'Keep your home cooler in summer and warmer in winter while reducing energy costs.',
    recommended: 'Honeycomb Shades, Solar Shades, Cellular Shades',
  },
  {
    number: '06',
    title: 'Smart Home',
    icon: '⌁',
    description:
      'Integrate your window treatments with Alexa, Google Home, or Apple HomeKit.',
    recommended: 'Motorized Shades, Smart Controllers, Automation Systems',
  },
  {
    number: '07',
    title: 'Child & Pet Safety',
    icon: '♡',
    description:
      'Cordless and motorized options for a safer home for your loved ones.',
    recommended: 'Cordless Shades, Motorized Shades, Wandless Options',
  },
  {
    number: '08',
    title: 'UV Protection',
    icon: 'UV',
    description: 'Protect furniture, floors, and artwork from harsh UV rays.',
    recommended: 'Solar Shades, UV Protective Shades, Window Films',
  },
  {
    number: '09',
    title: 'Luxury Living',
    icon: '◇',
    description:
      'Elevate your interiors with high-end window treatments tailored to your style.',
    recommended: 'Roman Shades, Designer Fabrics, Custom Drapery',
  },
  {
    number: '10',
    title: 'Large Windows',
    icon: '▥',
    description:
      'Custom solutions for oversized, tall, or hard-to-reach windows.',
    recommended: 'Motorized Shades, Vertical Shades, Drapery Tracks',
  },
];

const getGalleryImageUrl = (item?: GalleryItem) => {
  if (!item) return null;

  return (
    item.imageUrl ||
    item.secureUrl ||
    item.url ||
    item.image ||
    null
  );
};

const getGalleryOrder = (item: GalleryItem) => {
  return item.sortOrder ?? 999;
};

export default function LandingGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const rowRefs = useRef<(HTMLElement | null)[]>([]);
  const [visibleRows, setVisibleRows] = useState<Set<string>>(new Set());

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch('/api/gallery');

        if (!res.ok) {
          throw new Error('Failed to fetch gallery.');
        }

        const data = await res.json();

        if (Array.isArray(data?.items) && data.items.length > 0) {
          const orderedItems = data.items
            .filter((item: GalleryItem) => item.isActive !== false)
            .filter((item: GalleryItem) => Boolean(getGalleryImageUrl(item)))
            .sort((a: GalleryItem, b: GalleryItem) => {
              const orderA = getGalleryOrder(a);
              const orderB = getGalleryOrder(b);

              if (orderA !== orderB) return orderA - orderB;

              return a.title.localeCompare(b.title);
            });

          setItems(orderedItems);
          return;
        }

        setItems([]);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const rowId = (entry.target as HTMLElement).dataset.rowId;

          if (rowId) {
            setVisibleRows((prev) => {
              const next = new Set(prev);
              next.add(rowId);
              return next;
            });
          }

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.22,
        rootMargin: '0px 0px -70px 0px',
      }
    );

    rowRefs.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [loading]);

  const getImage = (index: number) => {
    return getGalleryImageUrl(items[index]) || '/images/hero-blinds-bg.png';
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#141922] py-16 text-white lg:py-20"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-[32rem] w-[32rem] rounded-full bg-[#082A55]/30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_35%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:100%_96px] opacity-20" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.28em] text-[#C99A3E]">
            Inspiration
          </p>

          <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-5xl">
            Solutions That Transform Your Home
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/70">
            Scroll to explore the benefits of smart window treatments.
          </p>

          <div className="mx-auto mt-5 h-px w-20 bg-[#C99A3E]" />
        </div>

        {loading ? (
          <div className="mx-auto max-w-6xl overflow-hidden bg-white">
            {[...Array(5)].map((_, index) => (
              <div
                key={index}
                className="h-[320px] animate-pulse border-b border-[#E6E1D8] bg-[#F7F2EA]"
              />
            ))}
          </div>
        ) : (
          <div className="relative mx-auto max-w-6xl">
            {/* Rows */}
            <div className="overflow-hidden border border-white/10 bg-white shadow-[0_35px_90px_rgba(0,0,0,0.35)]">
              {solutions.map((solution, index) => {
                const reverse = index % 2 === 1;
                const slideSide = reverse ? 'right' : 'left';
                const isVisible = visibleRows.has(solution.number);

                const imageHiddenClass = reverse
                  ? 'translate-x-20 opacity-0'
                  : '-translate-x-20 opacity-0';

                const textHiddenClass = reverse
                  ? '-translate-x-20 opacity-0'
                  : 'translate-x-20 opacity-0';

                return (
                  <article
                    ref={(element) => {
                      rowRefs.current[index] = element;
                    }}
                    data-row-id={solution.number}
                    key={solution.number}
                    className={`relative grid grid-cols-1 border-b border-[#E6E1D8] last:border-b-0 lg:h-[330px] ${
                      reverse
                        ? 'lg:grid-cols-[40%_60%]'
                        : 'lg:grid-cols-[60%_40%]'
                    }`}
                  >
                    {/* Desktop side label */}
                    <div
                      className={`pointer-events-none absolute top-1/2 z-20 hidden -translate-y-1/2 xl:block ${
                        slideSide === 'left'
                          ? '-left-[5.8rem] text-left'
                          : '-right-[5.8rem] text-right'
                      }`}
                    >
                      <p className="text-[10px] font-extrabold uppercase leading-4 tracking-[0.16em] text-white/85">
                        Slide In
                        <br />
                        From {slideSide === 'left' ? 'Left' : 'Right'}
                      </p>

                      <div
                        className={`mt-4 flex text-4xl font-light text-[#C99A3E] ${
                          slideSide === 'left'
                            ? 'justify-start'
                            : 'justify-end'
                        }`}
                      >
                        {slideSide === 'left' ? '→' : '←'}
                      </div>
                    </div>

                    {/* Image */}
                    <div
                      className={`relative h-[260px] overflow-hidden bg-[#041B38] transition-all duration-700 ease-out sm:h-[300px] lg:h-full ${
                        reverse ? 'lg:order-2' : 'lg:order-1'
                      } ${
                        isVisible
                          ? 'translate-x-0 opacity-100'
                          : imageHiddenClass
                      }`}
                    >
                      <img
                        src={getImage(index)}
                        alt={solution.title}
                        className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#041B38]/35 via-transparent to-transparent" />
                    </div>

                    {/* Text */}
                    <div
                      className={`flex h-full min-h-[280px] items-center bg-[#F7F2EA] p-7 text-[#082A55] transition-all duration-700 ease-out sm:p-9 lg:min-h-0 lg:px-8 ${
                        reverse ? 'lg:order-1' : 'lg:order-2'
                      } ${
                        isVisible
                          ? 'translate-x-0 opacity-100'
                          : textHiddenClass
                      }`}
                    >
                      <div className="max-w-md">
                        <p className="mb-4 font-serif text-2xl font-bold text-[#C99A3E]">
                          {solution.number}
                        </p>

                        <div className="mb-4 flex items-center gap-5">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#082A55]/15 bg-white text-2xl font-bold text-[#082A55] shadow-sm">
                            {solution.icon}
                          </div>

                          <h3 className="font-serif text-3xl font-bold leading-tight tracking-[-0.02em] text-[#082A55] sm:text-4xl">
                            {solution.title}
                          </h3>
                        </div>

                        <p className="max-w-sm text-sm leading-6 text-[#24364f]">
                          {solution.description}
                        </p>

                        <div className="mt-5">
                          <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#C99A3E]">
                            Recommended For You
                          </p>

                          <p className="text-xs font-bold leading-5 text-[#24364f]">
                            {solution.recommended}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom CTA Bar */}
            <div className="grid grid-cols-1 border border-t-0 border-white/10 bg-[#1b2029] lg:grid-cols-[1fr_auto]">
              <div className="flex items-center gap-4 px-7 py-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C99A3E]/35 text-[#C99A3E]">
                  ✦
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-white">
                    Get Expert Advice For Your Home
                  </h3>

                  <p className="mt-1 text-sm text-white/65">
                    Tell us what matters most to you. We'll recommend the
                    perfect custom window treatment solution for your home and
                    handle everything from consultation to professional
                    installation.
                  </p>
                </div>
              </div>

              <div className="flex items-center px-7 pb-6 lg:pb-0">
                <a
                  href="#appointment"
                  className="inline-flex w-full items-center justify-center gap-3 bg-[#C99A3E] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.22)] transition hover:bg-white hover:text-[#082A55] lg:w-auto"
                >
                  Book Free Consultation
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}