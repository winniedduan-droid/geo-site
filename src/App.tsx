import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProcessSection } from './components/ProcessSection';
import { SolutionsSection } from './components/SolutionsSection';
import { DashboardBanner } from './components/DashboardBanner';
import { EndorsementSection } from './components/EndorsementSection';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'demo' | 'diagnosis'>('demo');
  const [presetIndustry, setPresetIndustry] = useState<string | undefined>(undefined);

  const handleOpenLeadModal = useCallback(
    (mode: 'demo' | 'diagnosis', industry?: string) => {
      setModalMode(mode);
      setPresetIndustry(industry);
      setModalOpen(true);
    },
    []
  );

  const handleNavigateSection = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A]">
      <Header
        onOpenLeadModal={handleOpenLeadModal}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        <HeroSection onOpenLeadModal={handleOpenLeadModal} />
        <CapabilitiesSection />
        <ProcessSection />
        <SolutionsSection />
        <DashboardBanner onOpenLeadModal={handleOpenLeadModal} />
        <EndorsementSection />
      </main>

      <Footer onOpenLeadModal={handleOpenLeadModal} />

      <LeadModal
        open={modalOpen}
        mode={modalMode}
        presetIndustry={presetIndustry}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
