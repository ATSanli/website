'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { getGalleryByCategory } from '@/data/gallery';

type Item = {
  id: string;
  title?: string;
  subtitle?: string;
  imageUrl: string;
};

const clamp = (value: number, min = 0, max = 1) => {
  return Math.min(Math.max(value, min), max);
};

const easeInOut = (value: number) => {
  return value * value * (3 - 2 * value);
};

export default function CurtainShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopStickyRef = useRef<HTMLDivElement | null>(null);
  const mobileStickyRef = useRef<HTMLDivElement | null>(null);

  const [items, setItems] = useState<Item[]>([]);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  const activeIndexRef = useRef(0);
  const visibleItems = items.slice(0, 5);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsReducedMotion(reducedMotion);

    const fetchItems = async () => {
      try {
        const res = await fetch('/api/curtain-showcase');

        if (!res.ok) {
          throw new Error('Curtain showcase API unavailable');
        }

        const data = await res.json();
        const apiItems = Array.isArray(data?.items) ? data.items : Array.isArray(data) ? data : [];

        if (apiItems.length > 0) {
          setItems(
            apiItems.map((it: Item) => ({
              id: it.id,
              title: it.title,
              subtitle: it.subtitle,
              imageUrl: it.imageUrl,
            }))
          );
          return;
        }
      } catch {
        // Fallback to static gallery curtains
      }

      const fallback = getGalleryByCategory('curtains')
        .slice(0, 5)
        .map((g) => ({
          id: g.id,
          title: g.title,
          subtitle: '',
          imageUrl: g.imageUrl,
        }));

      setItems(fallback);
    };

    fetchItems();
  }, []);

  // Desktop: 5 curtains side-by-side, each goes down then up.
  useEffect(() => {
    if (isReducedMotion) return;

    const section = sectionRef.current;
    const sticky = desktopStickyRef.current;

    if (!section || !sticky || visibleItems.length === 0) return;

    let raf = 0;

    const onScroll = () => {
      if (window.innerWidth < 1024) return;

      if (raf) cancelAnimationFrame(raf);

      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const scrollableDistance = Math.max(section.offsetHeight - viewportHeight, 1);
        const sectionProgress = clamp(-rect.top / scrollableDistance, 0, 1);

        const children = sticky.querySelectorAll<HTMLElement>('[data-desktop-curtain-index]');
        const totalItems = Math.max(children.length, 1);
        const rawProgress = sectionProgress * totalItems;

        children.forEach((el, index) => {
          const localProgress = clamp(rawProgress - index, 0, 1);

          const wave =
            localProgress <= 0.5
              ? localProgress / 0.5
              : (1 - localProgress) / 0.5;

          const easedWave = easeInOut(clamp(wave));

          const translateY = -150 + easedWave * 150;
          const opacity =
            localProgress > 0 && localProgress < 1 ? 0.22 + easedWave * 0.78 : 0.12;
          const scale = 0.94 + easedWave * 0.06;
          const rotate = (index % 2 === 0 ? -1 : 1) * (1 - easedWave) * 1.2;

          el.style.transform = `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`;
          el.style.opacity = String(opacity);
          el.style.zIndex = String(20 + Math.round(easedWave * 30));
        });
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [visibleItems.length, isReducedMotion]);

  // Mobile: one curtain focused at a time. Down -> up -> next curtain.
  useEffect(() => {
    if (isReducedMotion) return;

    const section = sectionRef.current;
    const sticky = mobileStickyRef.current;

    if (!section || !sticky || visibleItems.length === 0) return;

    let raf = 0;

    const onScroll = () => {
      if (window.innerWidth >= 1024) return;

      if (raf) cancelAnimationFrame(raf);

      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const scrollableDistance = Math.max(section.offsetHeight - viewportHeight, 1);
        const sectionProgress = clamp(-rect.top / scrollableDistance, 0, 1);

        const children = sticky.querySelectorAll<HTMLElement>('[data-mobile-curtain-index]');
        const totalItems = Math.max(children.length, 1);
        const rawProgress = sectionProgress * totalItems;

        const currentIndex = Math.min(Math.floor(rawProgress), totalItems - 1);

        if (currentIndex !== activeIndexRef.current) {
          activeIndexRef.current = currentIndex;
          setActiveMobileIndex(currentIndex);
        }

        children.forEach((el, index) => {
          const localProgress = clamp(rawProgress - index, 0, 1);

          const isActive = localProgress > 0 && localProgress < 1;
          const wave =
            localProgress <= 0.5
              ? localProgress / 0.5
              : (1 - localProgress) / 0.5;

          const easedWave = easeInOut(clamp(wave));

          const translateY = -130 + easedWave * 130;
          const opacity = isActive ? 0.18 + easedWave * 0.82 : 0;
          const scale = 0.92 + easedWave * 0.08;
          const blur = isActive ? (1 - easedWave) * 2.5 : 4;

          el.style.transform = `translateY(${translateY}px) scale(${scale})`;
          el.style.opacity = String(opacity);
          el.style.filter = `blur(${blur}px)`;
          el.style.pointerEvents = isActive ? 'auto' : 'none';
          el.style.zIndex = isActive ? '30' : '10';
        });
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [visibleItems.length, isReducedMotion]);

  const scrollHeightStyle = {
    '--curtain-desktop-scroll-height': `${Math.max(visibleItems.length, 1) * 110 + 120}vh`,
    '--curtain-mobile-scroll-height': `${Math.max(visibleItems.length, 1) * 125 + 70}vh`,
  } as CSSProperties;

  if (isReducedMotion) {
    return (
      <section className="bg-[#F7F2EA] py-14">
        <div className="container-max">
          <div className="mb-8 text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              Curtains Collection
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight text-[#082A55] lg:text-5xl">
              Beautiful Curtains for Every Style
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {visibleItems.map((item, index) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.12)]"
              >
                <div className="relative h-72 w-full lg:h-96">
                  <img
                    src={item.imageUrl}
                    alt={item.title || `Curtain style ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-4">
                  <h4 className="font-serif text-lg font-bold text-[#082A55]">
                    {item.title || `Curtain Style ${index + 1}`}
                  </h4>

                  <p className="mt-1 text-sm text-[#64748B]">
                    {item.subtitle || 'Premium custom curtain design'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[var(--curtain-mobile-scroll-height)] bg-[#F7F2EA] lg:min-h-[var(--curtain-desktop-scroll-height)]"
      style={scrollHeightStyle}
    >
      {/* Desktop sticky scroll animation */}
      <div
        ref={desktopStickyRef}
        className="hidden lg:sticky lg:top-[10px] lg:flex lg:h-[calc(100vh-88px)] lg:items-start lg:overflow-hidden lg:pt-8"
      >
        <div className="container-max w-full">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
              Curtains Collection
            </p>

            <h2 className="font-serif text-4xl font-bold leading-tight text-[#082A55] lg:text-5xl">
              Beautiful Curtains for Every Style
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#64748B]">
              Scroll to explore premium curtain styles selected for elegant ILLINOIS / WISCONSIN / INDIANA homes.
            </p>
          </div>

          <div className="relative mx-auto max-w-7xl">
            <div className="absolute left-0 right-0 top-0 z-40 mx-auto h-4 max-w-6xl rounded-full bg-gradient-to-r from-[#041B38] via-[#082A55] to-[#041B38] shadow-[0_12px_30px_rgba(4,27,56,0.22)]" />

            <div className="grid grid-cols-5 gap-4 pt-4">
              {visibleItems.map((item, index) => (
                <div
                  key={item.id}
                  data-desktop-curtain-index={index}
                  className="relative overflow-hidden rounded-b-[2rem] rounded-t-sm border border-white/70 bg-white shadow-[0_28px_65px_rgba(4,27,56,0.20)] will-change-transform"
                  style={{
                    transform: 'translateY(-150px) scale(0.94)',
                    opacity: 0.12,
                    transition: 'transform 0.12s linear, opacity 0.12s linear',
                  }}
                >
                  <div className="absolute left-1/2 top-0 z-20 flex -translate-x-1/2 gap-3">
                    <span className="h-5 w-2 rounded-b-full bg-[#C99A3E]" />
                    <span className="h-5 w-2 rounded-b-full bg-[#C99A3E]" />
                    <span className="h-5 w-2 rounded-b-full bg-[#C99A3E]" />
                  </div>

                  <div className="relative h-[440px] w-full overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.title || `Curtain style ${index + 1}`}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#041B38]/55" />

                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <h4 className="font-serif text-xl font-bold leading-tight">
                        {item.title || `Curtain Style ${index + 1}`}
                      </h4>

                      <p className="mt-1 text-sm text-white/80">
                        {item.subtitle || 'Premium custom curtain design'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#64748B]">
              <span>Scroll</span>
              <span className="h-px w-14 bg-[#C99A3E]" />
              <span>One Curtain At A Time</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky story animation */}
      <div
        ref={mobileStickyRef}
        className="sticky top-[72px] flex h-[calc(100vh-72px)] items-center overflow-hidden py-5 lg:hidden"
      >
        <div className="container-max w-full">
          <div className="mb-3 text-center">
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              Curtains Collection
            </p>

            <h2 className="mx-auto max-w-sm font-serif text-3xl font-bold leading-tight text-[#082A55]">
              Beautiful Curtains for Every Style
            </h2>

            <p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-[#64748B]">
              Scroll to view each curtain style.
            </p>
          </div>

          <div className="relative mx-auto h-[58vh] min-h-[370px] max-h-[520px] w-full max-w-[390px]">
            <div className="absolute left-1/2 top-0 z-50 h-3 w-[88%] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#041B38] via-[#082A55] to-[#041B38] shadow-[0_10px_24px_rgba(4,27,56,0.25)]" />

            {visibleItems.map((item, index) => (
              <div
                key={item.id}
                data-mobile-curtain-index={index}
                className="absolute inset-x-0 top-3 overflow-hidden rounded-b-[2rem] rounded-t-sm border border-white/80 bg-white shadow-[0_28px_70px_rgba(4,27,56,0.22)] will-change-transform"
                style={{
                  height: 'calc(100% - 12px)',
                  transform: 'translateY(-130px) scale(0.92)',
                  opacity: 0,
                  filter: 'blur(4px)',
                  transition: 'transform 0.12s linear, opacity 0.12s linear, filter 0.12s linear',
                }}
              >
                <div className="absolute left-1/2 top-0 z-20 flex -translate-x-1/2 gap-4">
                  <span className="h-5 w-2 rounded-b-full bg-[#C99A3E]" />
                  <span className="h-5 w-2 rounded-b-full bg-[#C99A3E]" />
                  <span className="h-5 w-2 rounded-b-full bg-[#C99A3E]" />
                </div>

                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title || `Curtain style ${index + 1}`}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#041B38]/70" />

                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#082A55] shadow-sm">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <h4 className="font-serif text-2xl font-bold leading-tight">
                      {item.title || `Curtain Style ${index + 1}`}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-white/82">
                      {item.subtitle || 'Premium custom curtain design'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            {visibleItems.map((item, index) => (
              <span
                key={item.id}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeMobileIndex
                    ? 'w-8 bg-[#082A55]'
                    : 'w-2 bg-[#C99A3E]/45'
                }`}
              />
            ))}
          </div>

          <p className="mt-3 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#64748B]">
            Scroll Down
          </p>
        </div>
      </div>
    </section>
  );
}