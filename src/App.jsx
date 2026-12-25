import { useState } from 'react';
import { certifications } from './data/certifications';
import { ThemeProvider } from './hooks';
import { CertificateLightbox } from './components/CertificateLightbox';
import { CursorGlow } from './components/CursorGlow';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgress } from './components/ScrollProgress';
import { AboutSection } from './sections/AboutSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="ambient-grid" />
      <div className="ambient-orb ambient-orb--purple" />
      <div className="ambient-orb ambient-orb--cyan" />
      <div className="ambient-orb ambient-orb--blue" />
      <div className="ambient-particles" />
      <div className="ambient-noise" />
    </div>
  );
}

export function App() {
  const [activeCertificateIndex, setActiveCertificateIndex] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="relative min-h-screen">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-[var(--accent-purple)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <AmbientBackdrop />
        <CursorGlow />
        <ScrollProgress />
        <Navbar />

        <main id="main-content">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ExperienceSection />
          <EducationSection />
          <CertificationsSection onSelectCertificate={setActiveCertificateIndex} />
          <AchievementsSection />
          <ContactSection />
        </main>

        <Footer />

        <CertificateLightbox
          certificates={certifications}
          activeIndex={activeCertificateIndex}
          onClose={() => setActiveCertificateIndex(null)}
          onChangeIndex={setActiveCertificateIndex}
        />

        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;
