'use client';

import { whyChooseUs } from '@/data/services';
import Card from '@/components/ui/Card';

export default function WhyChooseUs() {
  return (
    <section className="section bg-background">
      <div className="container-max">
        <div className="section-header">
          <h2 className="text-primary">Why Choose EBlind Store</h2>
          <p>Designed for Chicago Homes. Built Around You.</p>
        </div>

        <div className="grid-cols-responsive">
          {whyChooseUs.map((reason) => (
            <Card key={reason.title}>
              <div className="p-6">
                <span className="text-5xl block mb-4">{reason.icon}</span>
                <h3 className="text-xl font-bold text-primary mb-3">{reason.title}</h3>
                <p className="text-muted">{reason.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
