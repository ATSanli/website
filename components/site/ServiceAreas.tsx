'use client';

import { serviceAreas } from '@/data/serviceAreas';
import { siteConfig } from '@/lib/config';
import Button from '@/components/ui/Button';

export default function ServiceAreas() {
  const handlePhoneClick = () => {
    window.location.href = `tel:${siteConfig.phone}`;
  };

  const chicagoNeighborhoods = serviceAreas
    .filter((a) => a.zone && a.type === 'neighborhood')
    .slice(0, 8);
  const suburbs = serviceAreas
    .filter((a) => a.type === 'suburb')
    .slice(0, 8);

  return (
    <section className="section bg-background">
      <div className="container-max">
        <div className="section-header">
          <h2 className="text-primary">Proudly Serving Chicago & Nearby Areas</h2>
          <p>Professional window treatment consultation and installation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Chicago Neighborhoods */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6">Chicago Neighborhoods</h3>
            <div className="grid grid-cols-2 gap-3">
              {chicagoNeighborhoods.map((area) => (
                <div
                  key={area.name}
                  className="px-4 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <p className="font-medium text-primary">{area.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Suburbs */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6">Surrounding Suburbs</h3>
            <div className="grid grid-cols-2 gap-3">
              {suburbs.map((area) => (
                <div
                  key={area.name}
                  className="px-4 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <p className="font-medium text-primary">{area.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center bg-white rounded-xl shadow-md p-8">
          <p className="text-lg text-muted mb-4">
            📍 Not sure if we service your area?
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={handlePhoneClick}
          >
            Call Us Today - {siteConfig.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}
