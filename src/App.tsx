import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { LaunchGuaranteeSection } from './components/LaunchGuaranteeSection';
import { WhyCarefinitySection } from './components/WhyCarefinitySection';
import { ContactCtaSection } from './components/ContactCtaSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7FAFC] text-[#102A43]">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <LaunchGuaranteeSection />
        <WhyCarefinitySection />
        <ContactCtaSection />
      </main>
      <Footer />
    </div>
  );
}
