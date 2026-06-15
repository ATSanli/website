'use client';

import { testimonials } from '@/data/testimonials';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container-max">
        <div className="section-header">
          <h2 className="text-primary">Customer Testimonials</h2>
          <p>Trusted by Chicago homeowners</p>
        </div>

        <div className="grid_cols-responsive">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} elevated>
              <div className="p-6">
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-accent text-lg">
                      ★
                    </span>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-muted italic mb-6">"{testimonial.text}"</p>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <p className="font-bold text-primary">{testimonial.name}</p>
                  <p className="text-sm text-muted">{testimonial.location}</p>
                  {testimonial.product && (
                    <Badge variant="secondary" size="sm" className="mt-2">
                      {testimonial.product}
                    </Badge>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
