import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import ServicesSection from '@/components/home/ServicesSection';
import CountriesSection from '@/components/home/CountriesSection';
import StatsSection from '@/components/home/StatsSection';
import WhoWeAreSection from '@/components/home/WhoWeAreSection';
import WhyChooseSection from '@/components/home/WhyChooseSection';
import PartnersSection from '@/components/home/PartnersSection';
import CTASection from '@/components/home/CTASection';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Index = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <div className="scroll-reveal">
          <WhoWeAreSection />
        </div>
        <div className="scroll-reveal">
          <ServicesSection />
        </div>
        <div className="scroll-reveal">
          <CountriesSection />
        </div>
        <div className="scroll-reveal">
          <WhyChooseSection />
        </div>
        <div className="scroll-reveal">
          <PartnersSection />
        </div>
        <div className="scroll-reveal">
          <CTASection />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
