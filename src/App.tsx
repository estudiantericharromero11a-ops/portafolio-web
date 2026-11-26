import { useEffect, useState } from 'react';
import { CompetenciesSection } from './components/CompetenciesSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { NAV_ITEMS } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('sobre-mi');
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Header
        activeSection={activeSection}
        onOpenResume={() => setResumeModalOpen(true)}
        onNavigate={handleNavigate}
      />

      <main className="no-print w-full pt-20 flex-1 bg-surface">
        <div className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-8 overflow-x-clip">
          {/* Ambient Glow Fields */}
          <div
            aria-hidden="true"
            className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute top-48 -right-24 w-[400px] h-[300px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none"
          />

          <HeroSection
            onNavigate={handleNavigate}
            onOpenResume={() => setResumeModalOpen(true)}
          />

          <CompetenciesSection
            selectedTech={selectedTech}
            onSelectTech={setSelectedTech}
            onJumpToProjects={() => handleNavigate('proyectos')}
          />

          <ProjectsSection
            selectedTech={selectedTech}
            onClearTechFilter={() => setSelectedTech(null)}
          />

          <ExperienceSection />

          <ContactSection />
        </div>
      </main>

      <Footer />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

    </div>
  );
}
