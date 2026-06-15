import Hero from '@/components/site/Hero';
import AppointmentForm from '@/components/site/AppointmentForm';
import TrustBar from '@/components/site/TrustBar';
import ProductCategories from '@/components/site/ProductCategories';
import WhyChooseUs from '@/components/site/WhyChooseUs';
import HowItWorks from '@/components/site/HowItWorks';
import GalleryPreview from '@/components/site/GalleryPreview';
import Testimonials from '@/components/site/Testimonials';
import ServiceAreas from '@/components/site/ServiceAreas';
import FAQSection from '@/components/site/FAQSection';
import FinalCTA from '@/components/site/FinalCTA';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Trust Bar */}
      <TrustBar />

      {/* Appointment Form Section */}
      <section id="appointment" className="section bg-background">
        <div className="container-sm">
          <AppointmentForm variant="full" />
        </div>
      </section>

      {/* Product Categories */}
      <ProductCategories />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* How It Works */}
      <HowItWorks />

      {/* Gallery Preview */}
      <GalleryPreview />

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
