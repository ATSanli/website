'use client';

import { useEffect, useState } from 'react';
import { getFeaturedGallery } from '@/data/gallery';

type GalleryItem = {
  id: string;
  title: string;
  category?: string | null;
  imageUrl: string;
};

type StyleItem = {
  title: string;
  label: string;
  description: string;
};

type RoomItem = {
  title: string;
  description: string;
  products: string;
};

const styles: StyleItem[] = [
  {
    title: 'Modern Minimal',
    label: 'Clean & Calm',
    description:
      'Simple lines, soft fabrics, and neutral tones for a clean modern home.',
  },
  {
    title: 'Warm Luxury',
    label: 'Elegant & Cozy',
    description:
      'Layered drapery, rich textures, and premium details for a refined interior.',
  },
  {
    title: 'Smart Living',
    label: 'Motorized Comfort',
    description:
      'Motorized blinds and shades designed for convenience, privacy, and control.',
  },
  {
    title: 'Soft Natural',
    label: 'Light & Airy',
    description:
      'Light-filtering fabrics that bring warmth, daylight, and softness into the room.',
  },
];

const rooms: RoomItem[] = [
  {
    title: 'Living Room',
    description:
      'Create a welcoming space with light control, privacy, and a polished finish.',
    products: 'Sheer Shades, Drapery, Roller Shades',
  },
  {
    title: 'Bedroom',
    description:
      'Sleep better with blackout solutions, soft fabrics, and cozy layered treatments.',
    products: 'Blackout Shades, Honeycomb Shades, Curtains',
  },
  {
    title: 'Kitchen',
    description:
      'Choose practical, easy-to-clean window treatments that still look premium.',
    products: 'Faux Wood Blinds, Roller Shades, Solar Shades',
  },
  {
    title: 'Office',
    description:
      'Reduce glare, improve focus, and keep your workspace comfortable all day.',
    products: 'Solar Shades, Light Filtering Shades, Motorized Shades',
  },
  {
    title: 'Large Windows',
    description:
      'Cover tall, wide, or hard-to-reach windows with custom-fit solutions.',
    products: 'Motorized Shades, Drapery Tracks, Vertical Shades',
  },
  {
    title: 'Smart Home',
    description:
      'Integrate your window treatments with remotes, phones, and smart home systems.',
    products: 'Motorized Shades, Smart Controllers, Automation',
  },
];

export default function Inspiration() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch('/api/gallery');

        if (!res.ok) {
          throw new Error('Failed to fetch gallery.');
        }

        const data = await res.json();

        if (Array.isArray(data?.items) && data.items.length > 0) {
          setItems(data.items);
          return;
        }

        const fallback = getFeaturedGallery(12).map((item, index) => ({
          id: item.id || `fallback-${index}`,
          title: item.title,
          category: 'Window Treatment',
          imageUrl: item.imageUrl,
        }));

        setItems(fallback);
      } catch {
        const fallback = getFeaturedGallery(12).map((item, index) => ({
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

  const getImage = (index: number) => {
    if (items.length === 0) return '/images/hero-blinds-bg.png';

    return items[index % items.length]?.imageUrl || '/images/hero-blinds-bg.png';
  };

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
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.28em] text-[#C99A3E]">
                Inspiration
              </p>

              <h1 className="max-w-3xl font-serif text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:text-7xl">
                Ideas for Beautiful, Smarter Windows.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                Explore design ideas for custom blinds, shades, curtains,
                drapery, and motorized window treatments made for ILLINOIS / WISCONSIN / INDIANA homes.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#style-guide"
                  className="inline-flex items-center justify-center rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
                >
                  Explore Styles
                </a>

                <a
                  href="#appointment"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.08] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
                >
                  Book Free Consultation
                </a>
              </div>
            </div>

            {/* Hero Collage */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <div className="h-56 overflow-hidden rounded-[1.6rem] border border-white/15 bg-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
                  <img
                    src={getImage(0)}
                    alt="Window treatment inspiration"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="h-40 overflow-hidden rounded-[1.6rem] border border-white/15 bg-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
                  <img
                    src={getImage(1)}
                    alt="Custom blinds inspiration"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="h-40 overflow-hidden rounded-[1.6rem] border border-white/15 bg-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
                  <img
                    src={getImage(2)}
                    alt="Custom shades inspiration"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="h-56 overflow-hidden rounded-[1.6rem] border border-white/15 bg-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
                  <img
                    src={getImage(3)}
                    alt="Drapery inspiration"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Style Guide */}
      <section id="style-guide" className="relative bg-[#F7F2EA] py-16 lg:py-24">
        <div className="container-max">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
              Choose Your Style
            </p>

            <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
              Start With the Look You Want.
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-[#64748B]">
              Whether your home feels modern, cozy, classic, or smart, the right
              window treatment should match your lifestyle and interior style.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {styles.map((style, index) => (
              <article
                key={style.title}
                className="group overflow-hidden rounded-[1.6rem] border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(4,27,56,0.14)]"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={getImage(index + 4)}
                    alt={style.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#041B38]/75 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                      {style.label}
                    </p>

                    <h3 className="mt-1 font-serif text-2xl font-bold text-white">
                      {style.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm leading-6 text-[#64748B]">
                    {style.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Room Inspiration */}
      <section className="relative bg-white py-16 lg:py-24">
        <div className="container-max">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
              Room-by-Room Inspiration
            </p>

            <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
              Ideas for Every Room.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#64748B]">
              Each room needs a different balance of privacy, light control,
              comfort, and design.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room, index) => (
              <article
                key={room.title}
                className="rounded-[1.6rem] border border-[#E6E1D8] bg-[#F7F2EA] p-6 shadow-[0_18px_45px_rgba(4,27,56,0.06)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_28px_70px_rgba(4,27,56,0.12)]"
              >
                <div className="mb-5 h-52 overflow-hidden rounded-[1.2rem] bg-white">
                  <img
                    src={getImage(index + 8)}
                    alt={room.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                  Inspiration #{String(index + 1).padStart(2, '0')}
                </p>

                <h3 className="font-serif text-2xl font-bold text-[#082A55]">
                  {room.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#64748B]">
                  {room.description}
                </p>

                <div className="mt-5 rounded-2xl border border-[#E6E1D8] bg-white px-4 py-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#C99A3E]">
                    Recommended
                  </p>

                  <p className="mt-1 text-xs font-bold leading-5 text-[#082A55]">
                    {room.products}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Strip */}
      <section className="bg-[#F7F2EA] py-16 lg:py-20">
        <div className="container-max">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
                Recent Looks
              </p>

              <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55]">
                Real Project Inspiration.
              </h2>
            </div>

            <a
              href="/gallery"
              className="inline-flex items-center justify-center rounded-full border border-[#082A55]/20 bg-white px-6 py-3 text-sm font-extrabold uppercase tracking-[0.12em] text-[#082A55] transition hover:bg-[#082A55] hover:text-white"
            >
              View Full Gallery
            </a>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="h-64 animate-pulse rounded-[1.4rem] bg-white"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className="h-64 overflow-hidden rounded-[1.4rem] border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.08)]"
                >
                  <img
                    src={getImage(index + 2)}
                    alt="Recent window treatment project"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#041B38] px-4 py-14 text-white lg:py-16">
        <div className="container-max">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/[0.06] px-6 py-8 text-center shadow-[0_28px_85px_rgba(0,0,0,0.25)] backdrop-blur sm:px-8 lg:flex-row lg:text-left">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Need Help Choosing?
              </p>

              <h2 className="font-serif text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Let’s Design the Right Look for Your Home.
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
                Book a free in-home consultation and our team will help you
                choose the best style, fabric, color, and installation option.
              </p>
            </div>

            <a
              href="/#appointment"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
            >
              Book Free Consultation →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}