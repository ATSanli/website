'use client';

import { siteConfig } from '@/lib/config';
import Button from '@/components/ui/Button';

export default function Hero() {
  const handlePhoneClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = `tel:${siteConfig.phone}`;
  };

  return (
    <section
      id="home"
      className="section overflow-hidden bg-gradient-to-br from-background via-white to-background"
    >
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-primary mb-4 leading-tight">
              Custom Window Treatments For Chicago Homes
            </h1>

            <p className="text-lg text-muted mb-6 max-w-lg">
              Book a free in-home consultation for premium blinds, shades, curtains, drapery,
              and motorized window treatments. Custom measurements and professional installation.
            </p>

            {/* Trust Points */}
            <div className="space-y-3 mb-8">
              <div className="flex items-start space-x-3">
                <span className="text-accent text-xl">✓</span>
                <span className="text-text font-medium">Free In-Home Consultation</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-accent text-xl">✓</span>
                <span className="text-text font-medium">Custom Measurements</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-accent text-xl">✓</span>
                <span className="text-text font-medium">Professional Installation</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-accent text-xl">✓</span>
                <span className="text-text font-medium">Local Chicago Service</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => {
                  const element = document.getElementById('appointment');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {siteConfig.primaryCTA}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handlePhoneClick}
              >
                📞 {siteConfig.secondaryCTA}
              </Button>
            </div>

            {/* Small CTA */}
            <p className="text-sm text-muted mt-6">
              💬 Quick Response | No Obligation | 100% Free Consultation
            </p>
          </div>

          {/* Right Hero Image */}
          <div className="order-1 lg:order-2">
            <div className="relative h-96 lg:h-full min-h-96 bg-gradient-to-br from-primary to-dark rounded-2xl overflow-hidden shadow-2xl">
              {/* Placeholder for hero image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=600&h=600&fit=crop"
                  alt="Premium window treatments in Chicago home"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlay with gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />

              {/* Badge */}
              <div className="absolute bottom-6 left-6 bg-white text-primary px-4 py-2 rounded-full font-semibold shadow-lg">
                ⭐ Trusted by 1000+ Families
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
