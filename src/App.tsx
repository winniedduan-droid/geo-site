import { useCallback } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProcessSection } from './components/ProcessSection';
import { SolutionsSection } from './components/SolutionsSection';
import { DashboardBanner } from './components/DashboardBanner';
import { EndorsementSection } from './components/EndorsementSection';
import { CoreAdvantagesSection } from './components/CoreAdvantagesSection';
import { Footer } from './components/Footer';

export default function App() {
  const handleNavigateSection = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A]">
      <Header onNavigateSection={handleNavigateSection} />

      <main>
        <HeroSection />
        <CapabilitiesSection />
        <ProcessSection />
        <CoreAdvantagesSection />
        <SolutionsSection />
        <DashboardBanner />
        <EndorsementSection />
      </main>

      <Footer />
    </div>
  );
}
