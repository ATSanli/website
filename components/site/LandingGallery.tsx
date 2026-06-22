'use client';

import { useEffect, useState } from 'react';
import { getFeaturedGallery } from '@/data/gallery';

type GalleryItem = {
  id: string;
  title: string;
  category?: string | null;
  imageUrl: string;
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
    description:
      'Protect furniture, floors, and artwork from harsh UV rays.',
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

export default function GalleryPreview() {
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

        const fallback = getFeaturedGallery(10).map((item, index) => ({
          id: item.id || `fallback-${index}`,
          title: item.title,
          category: 'Window Treatment',
          imageUrl: item.imageUrl,
        }));

        setItems(fallback);
      } catch {
        const fallback = getFeaturedGallery(10).map((item, index) => ({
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
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#141922] py-16 text-white lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-[32rem] w-[32rem] rounded-full bg-[#082A55]/30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_35%)]" />
      </div>

      <div className="container-max relative z-10">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.28em] text-[#C99A3E]">
            Inspiration
          </p>

          <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-5xl">
            Find The Perfect Solution For Your Home!
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/70">
            Every home is different. Explore what matters most to you.
          </p>

          <div className="mx-auto mt-5 h-px w-20 bg-[#C99A3E]" />
        </div>

        {loading ? (
          <div className="mx-auto max-w-6xl space-y-4">
            {[...Array(5)].map((_, index) => (
              <div
                key={index}
                className="h-[260px] animate-pulse rounded-[1.5rem] bg-white/10"
              />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.5rem] border border-white/10 bg-white shadow-[0_35px_90px_rgba(0,0,0,0.35)]">
            {solutions.map((solution, index) => {
              const reverse = index % 2 === 1;

              return (
                <article
                  key={solution.number}
                  className="grid min-h-[280px] grid-cols-1 border-b border-[#E6E1D8] last:border-b-0 lg:grid-cols-2"
                >
                  {/* Image */}
                  <div
                    className={`relative min-h-[240px] overflow-hidden bg-[#041B38] lg:min-h-[280px] ${
                      reverse ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <img
                      src={getImage(index)}
                      alt={solution.title}
                      className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#041B38]/55 via-transparent to-transparent" />

                  </div>

                  {/* Text */}
                  <div
                    className={`flex min-h-[260px] items-center bg-[#F7F2EA] p-7 text-[#082A55] sm:p-9 lg:min-h-[280px] ${
                      reverse ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="max-w-md">
                      <p className="mb-5 font-serif text-2xl font-bold text-[#C99A3E]">
                        {solution.number}
                      </p>

                      <div className="mb-4 flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#082A55]/15 bg-white text-xl font-bold text-[#082A55] shadow-sm">
                          {solution.icon}
                        </div>

                        <h3 className="font-serif text-3xl font-bold leading-tight tracking-[-0.02em] text-[#082A55]">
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
        )}

        <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-4 rounded-[1.2rem] border border-white/10 bg-white/8 px-6 py-5 backdrop-blur-md sm:flex-row">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
              Free Expert Advice
            </p>

            <p className="mt-1 text-sm font-medium text-white/75">
              Tell us what matters most to you. We'll recommend the perfect custom window treatment solution for your home and handle everything from consultation to professional installation.
            </p>
          </div>

          <a
            href="#appointment"
            className="inline-flex items-center justify-center rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
          >
            Book Free Consultation →
          </a>
        </div>
      </div>


      
    </section>
  );
}