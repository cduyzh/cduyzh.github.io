import { MotionConfig } from 'motion/react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import type { Language } from './types/i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import Footer from './components/Footer';
import ContactSection from './components/ContactSection';
import FaqSection from './components/FaqSection';

function AppContent() {
  const { ui } = useLanguage();

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#projects">{ui.nav.skipToProjects}</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <ProjectsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default function App({ initialLanguage }: { initialLanguage?: Language }) {
  return (
    <ThemeProvider>
      <LanguageProvider initialLanguage={initialLanguage}>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
