import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsTicker } from './components/StatsTicker';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';
import { ContactFormModal } from './components/ContactFormModal';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [contactModalOpen, setContactModalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-white text-[#1b1b1f] selection:bg-[#0266ff] selection:text-white flex flex-col font-sans">
      {/* Navigation Header */}
      <Navbar 
        onOpenResume={() => setResumeOpen(true)} 
        onOpenContact={() => setContactModalOpen(true)} 
      />

      {/* Main Content */}
      <main className="flex-grow">
        <HeroSection />
        <StatsTicker />
        <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection 
          onOpenResume={() => setResumeOpen(true)} 
          onOpenMessageModal={() => setContactModalOpen(true)} 
        />
      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setResumeOpen(true)} />

      {/* Interactive Modals */}
      <CaseStudyModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      <ResumeModal 
        isOpen={resumeOpen} 
        onClose={() => setResumeOpen(false)} 
      />

      <ContactFormModal 
        isOpen={contactModalOpen} 
        onClose={() => setContactModalOpen(false)} 
      />
    </div>
  );
}
