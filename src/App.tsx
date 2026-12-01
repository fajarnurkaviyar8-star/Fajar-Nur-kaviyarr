import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectSection } from './components/ProjectSection';
import { SkillsSection } from './components/SkillsSection';
import { HobbiesSection } from './components/HobbiesSection';
import { ContactSection } from './components/ContactSection';
import { CVModal } from './components/CVModal';
import { GuideModal } from './components/GuideModal';
import { Footer } from './components/Footer';
import { getPortfolioData } from './data/portfolioData';
import { AppSettingsProvider, useAppSettings } from './context/AppSettingsContext';

function PortfolioContent() {
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const { language } = useAppSettings();
  const { contactInfo } = getPortfolioData(language);

  const handleOpenChat = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.open(contactInfo.whatsappUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-slate-900 dark:bg-[#0B0C10] dark:text-[#E0E2EC] flex flex-col font-sans selection:bg-[#FF5252] selection:text-white transition-colors duration-300">
      {/* Konten Website Utama (Disembunyikan saat mencetak CV) */}
      <div className={isCVOpen ? 'no-print flex flex-col flex-1' : 'flex flex-col flex-1'}>
        {/* Navigasi Bilah Atas */}
        <Navbar
          onOpenCV={() => setIsCVOpen(true)}
          onOpenGuide={() => setIsGuideOpen(true)}
        />

        {/* Area Konten Utama */}
        <main className="flex-1">
          <Hero
            onOpenCV={() => setIsCVOpen(true)}
            onOpenChat={handleOpenChat}
          />

          <AboutSection />

          <ExperienceSection />

          <ProjectSection />

          <SkillsSection />

          <HobbiesSection />

          <ContactSection />
        </main>

        {/* Kaki Halaman (Footer) */}
        <Footer
          onOpenGuide={() => setIsGuideOpen(true)}
          onOpenCV={() => setIsCVOpen(true)}
        />
      </div>

      {/* Modal Daftar Riwayat Hidup / CV */}
      <CVModal
        isOpen={isCVOpen}
        onClose={() => setIsCVOpen(false)}
      />

      {/* Modal Panduan */}
      <GuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppSettingsProvider>
      <PortfolioContent />
    </AppSettingsProvider>
  );
}
