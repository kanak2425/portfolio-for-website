import React, { useState } from 'react';
import { CinematicOpening } from './components/CinematicOpening';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsGrid } from './components/ProjectsGrid';
import { CaseStudyModal } from './components/CaseStudyModal';
import { LivePreviewModal } from './components/LivePreviewModal';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';

import { PROJECTS_DATA } from './data/projectsData';
import { Project } from './types';

export default function App() {
  // State for opening animation
  const [introSeen, setIntroSeen] = useState<boolean>(false);
  const [isReplayingIntro, setIsReplayingIntro] = useState<boolean>(false);

  // Modals state
  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null);
  const [activeLivePreview, setActiveLivePreview] = useState<Project | null>(null);
  const [consultationOpen, setConsultationOpen] = useState<boolean>(false);
  const [prefilledService, setPrefilledService] = useState<string>('');

  const handleOpenConsultation = (serviceName?: string) => {
    if (serviceName) setPrefilledService(serviceName);
    setConsultationOpen(true);
  };

  const handleSelectFeaturedProject = (projectId: string) => {
    const proj = PROJECTS_DATA.find((p) => p.id === projectId) || PROJECTS_DATA[0];
    setActiveCaseStudy(proj);
  };

  const handleReplayIntro = () => {
    setIsReplayingIntro(true);
    setIntroSeen(false);
  };

  return (
    <div className="min-h-screen bg-[#38462B] text-white font-sans-body relative selection:bg-[#A3BC81] selection:text-[#111827] overflow-x-hidden">
      {/* Cinematic Opening Sequence */}
      {(!introSeen || isReplayingIntro) && (
        <CinematicOpening
          onComplete={() => {
            setIntroSeen(true);
            setIsReplayingIntro(false);
          }}
          isReplay={isReplayingIntro}
        />
      )}

      {/* Main Agency Website Content */}
      <Navbar onOpenConsultation={() => handleOpenConsultation()} />

      <main>
        {/* Hero Section */}
        <Hero
          onOpenConsultation={() => handleOpenConsultation()}
          onSelectFeaturedProject={handleSelectFeaturedProject}
        />

        {/* Featured Projects Portfolio Grid (8 Concepts) */}
        <ProjectsGrid
          projects={PROJECTS_DATA}
          onOpenCaseStudy={(project) => setActiveCaseStudy(project)}
          onOpenLivePreview={(project) => setActiveLivePreview(project)}
        />
      </main>

      {/* Footer */}
      <Footer
        onReplayIntro={handleReplayIntro}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Case Study Modal */}
      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onOpenLivePreview={(proj) => setActiveLivePreview(proj)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Live Preview Device Simulator Modal */}
      <LivePreviewModal
        project={activeLivePreview}
        onClose={() => setActiveLivePreview(null)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Consultation Booking Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        prefilledService={prefilledService}
      />
    </div>
  );
}
