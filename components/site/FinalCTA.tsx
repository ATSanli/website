'use client';

import { siteConfig } from '@/lib/config';
import Button from '@/components/ui/Button';

export default function FinalCTA() {
  const handlePhoneClick = () => {
    window.location.href = `tel:${siteConfig.phone}`;
  };

  return (
    <section className="bg-primary text-white py-16 md:py-24">
      <div className="container-max">
        <div className="text-center mb-12">
          <h2 className="text-white mb-4">Get Your Free Window Treatment Quote</h2>
          <p className="text-xl opacity-90 mb-2">
            100% Free Consultation | No Obligation | Quick Response
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => {
              const element = document.getElementById('appointment');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {siteConfig.primaryCTA}
          </Button>
          <Button
            variant="accent"
            size="lg"
            onClick={handlePhoneClick}
          >
            📞 Call Now
          </Button>
        </div>

        <div className="mt-8 text-center text-opacity-80">
          <p className="mb-2">Available for consultation</p>
          <p>Monday - Saturday, 9 AM - 6 PM</p>
        </div>
      </div>
    </section>
  );
}
