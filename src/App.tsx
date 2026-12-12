import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { DetectionLabSection } from './components/DetectionLabSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactFooter } from './components/ContactFooter';

function PortfolioShell() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F9FAFB]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#10B981] focus:px-4 focus:py-2 focus:meta-text focus:font-semibold focus:text-[#04120C] focus:shadow-lg"
      >
        {t.meta.skipToContent}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <AboutSection />
        <DetectionLabSection />
        <ProjectsSection />
        <TechStackSection />
        <CredentialsSection />
      </main>
      <ContactFooter />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}

export default App;
