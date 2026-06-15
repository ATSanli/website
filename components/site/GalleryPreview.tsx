'use client';

import Link from 'next/link';
import { getFeaturedGallery } from '@/data/gallery';

export default function GalleryPreview() {
  const featured = getFeaturedGallery(6);

  return (
    <section className="section bg-background">
      <div className="container-max">
        <div className="section-header">
          <h2 className="text-primary">Our Gallery</h2>
          <p>See beautiful window treatments installed in Chicago homes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <div className="h-64 overflow-hidden bg-background relative">
                <img
                  src={item.imageUrl}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white">
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-sm opacity-90">{item.category}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/gallery">
            <button className="btn btn-primary">
              View Full Gallery
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
