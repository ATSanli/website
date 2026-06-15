'use client';

import Link from 'next/link';
import { services } from '@/data/services';
import Card from '@/components/ui/Card';

export default function ProductCategories() {
  return (
    <section className="section">
      <div className="container-max">
        <div className="section-header">
          <h2 className="text-primary">Our Services</h2>
          <p>Comprehensive window treatment solutions for every home style and budget</p>
        </div>

        <div className="grid-cols-responsive">
          {services.map((service) => (
            <Card key={service.id} elevated className="overflow-hidden group">
              {/* Image */}
              <div className="overflow-hidden h-48 bg-background">
                <img
                  src={service.image.url}
                  alt={service.image.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-4xl block mb-3">{service.icon}</span>
                <h3 className="text-2xl font-bold text-primary mb-3">{service.name}</h3>
                <p className="text-muted mb-6">{service.description}</p>

                <Link
                  href={service.image.alt}
                  className="inline-flex items-center text-accent font-semibold hover:text-primary transition-colors group"
                >
                  Explore
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
