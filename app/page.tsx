import Hero from '@/components/site/Hero';
import TrustBar from '@/components/site/TrustBar';
import WhyChooseUs from '@/components/site/WhyChooseUs';
import HowItWorks from '@/components/site/HowItWorks';
import GalleryPreview from '@/components/site/GalleryPreview';
import Testimonials from '@/components/site/Testimonials';
import ServiceAreas from '@/components/site/ServiceAreas';
import FAQSection from '@/components/site/FAQSection';
import FinalCTA from '@/components/site/FinalCTA';
import CurtainShowcase from '@/components/site/CurtainShowcase';
import Installation from '@/components/site/installation';

export default function Home() {
  return (
    <>
      {/* Hero Section - includes the main quote form */}
      <Hero />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/*installation*/}

      <Installation />

      {/* scroll effect products*/ }
      <CurtainShowcase />

      {/* Trust Bar - extra top padding allows hero form to overlap beautifully */}
      <section className="relative z-0 bg-white pt-10 lg:pt-10">
        <TrustBar />
      </section>

      {/* Beautiful Curtains Showcase */}
      <GalleryPreview />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* How It Works */}
      <HowItWorks />

      {/* Testimonials */}
      <Testimonials />

      {/* Service Areas */}
      <ServiceAreas />

      {/* FAQ Section */}
      <FAQSection />

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
}