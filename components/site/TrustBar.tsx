'use client';

import { trustPoints } from '@/data/services';

export default function TrustBar() {
  return (
    <section className="bg-primary text-white py-12 md:py-16">
      <div className="container-max">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
          {trustPoints.map((point) => (
            <div key={point.title} className="flex flex-col items-center text-center">
              <span className="text-4xl mb-3">{point.icon}</span>
              <h4 className="font-serif font-semibold mb-2">{point.title}</h4>
              <p className="text-sm opacity-90">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
