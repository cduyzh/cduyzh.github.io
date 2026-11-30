import { LanguageProvider, useLanguage } from './context/LanguageContext';
import type { Language } from './types/i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import Footer from './components/Footer';
import ContactSection from './components/ContactSection';

function AppContent() {
  const { ui } = useLanguage();

  return (
    <>
      <a className="skip-link" href="#projects">{ui.nav.skipToProjects}</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default function App({ initialLanguage }: { initialLanguage?: Language }) {
  return (
    <LanguageProvider initialLanguage={initialLanguage}>
      <AppContent />
    </LanguageProvider>
  );
}

