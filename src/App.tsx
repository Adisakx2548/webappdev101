import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { StarfieldBackground } from './components/effects/StarfieldBackground';
import { CursorSpotlight } from './components/effects/CursorSpotlight';
import { ScrollProgressBar } from './components/effects/ScrollProgressBar';
import { SplashScreen } from './components/effects/SplashScreen';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { AboutShowcase } from './components/sections/AboutShowcase';
import { EducationExperience } from './components/sections/EducationExperience';
import { PortfolioShowcase } from './components/sections/PortfolioShowcase';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './components/ui/ResumeModal';
import type { PortfolioTab } from './data/portfolioData';

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>('projects');
  const [resumeOpen, setResumeOpen] = useState(false);

  const jumpToPortfolioTab = (tab: PortfolioTab) => {
    setPortfolioTab(tab);
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#020617] text-slate-50">
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

        <StarfieldBackground />
        <CursorSpotlight />
        <ScrollProgressBar />
        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <AboutShowcase
            onOpenResume={() => setResumeOpen(true)}
            onJumpToProjects={() => jumpToPortfolioTab('projects')}
          />
          <EducationExperience onSelectPortfolioTab={jumpToPortfolioTab} />
          <PortfolioShowcase activeTab={portfolioTab} onTabChange={setPortfolioTab} />
          <ContactSection />
        </main>

        <Footer />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </LanguageProvider>
  );
}

export default App;
