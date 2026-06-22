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
import LandingGallery from '@/components/site/LandingGallery';


export default function Home() {
  return (
    <>
      {/* Hero Section - includes the main quote form */}
      <Hero />

      {/* How It Works */}
      <HowItWorks />

      {/* Landing Gallery */}
      <LandingGallery />

      {/* Why Choose Us */}
      <WhyChooseUs />


      {/* scroll effect products*/ }
      <CurtainShowcase />

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
}