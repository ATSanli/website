'use client';

import Link from 'next/link';
import { getFeaturedGallery } from '@/data/gallery';
import CurtainShowcase from './CurtainShowcase';

export default function GalleryPreview() {
  const featured = getFeaturedGallery(6);

  const scrollToAppointment = () => {
    const el = document.getElementById('appointment');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>

      {/* Premium Gallery Preview */}
      <section id="gallery" className="relative overflow-hidden bg-white py-16 lg:py-24">
        {/* Background details */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#C99A3E]/10 blur-3xl" />
          <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#082A55]/10 blur-3xl" />
        </div>

        <div className="container-max relative z-10">
          {/* Header */}
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
              Project Gallery
            </p>

            <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
              Beautiful Window Treatments
              <br className="hidden sm:block" /> Installed in Chicago Homes
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#64748B]">
              Explore custom blinds, shades, curtains, and drapery designed to bring
              privacy, comfort, and timeless style to every room.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item, index) => (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-[1.5rem] border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.10)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(4,27,56,0.18)] ${
                  index === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="relative h-72 w-full overflow-hidden sm:h-80">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#041B38]/5 to-[#041B38]/75" />

                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#082A55] shadow-sm backdrop-blur">
                    {item.category || 'Window Treatment'}
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <h3 className="font-serif text-2xl font-bold leading-tight">
                      {item.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/82">
                      Custom window treatment solution crafted for a refined Chicago home.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Box */}
          <div className="mt-14 overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#F7F2EA] shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
            <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
              <div>
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                  Inspired by these projects?
                </p>

                <h3 className="font-serif text-3xl font-bold leading-tight text-[#082A55] sm:text-4xl">
                  Let’s Design the Perfect
                  <br className="hidden sm:block" /> Window Treatment for Your Home.
                </h3>

                <p className="mt-4 max-w-2xl text-base leading-7 text-[#64748B]">
                  Book your free in-home consultation and let our team help you choose
                  the right style, fabric, and fit.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={scrollToAppointment}
                  className="rounded-full bg-[#082A55] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.25)] transition hover:bg-[#041B38]"
                >
                  Book Free Consultation
                </button>

                <Link
                  href="/gallery"
                  className="rounded-full border border-[#082A55]/20 bg-white px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white"
                >
                  View Full Gallery
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Trust Text */}
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#64748B]">
            <span>Custom Measurements</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
            <span>Premium Fabrics</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#C99A3E] sm:block" />
            <span>Professional Installation</span>
          </div>
        </div>
      </section>
    </>
  );
}