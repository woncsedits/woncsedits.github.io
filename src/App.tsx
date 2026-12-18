import { useState, useCallback, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectGallery } from './components/ProjectGallery';
import { TechnicalGuideSection } from './components/TechnicalGuideSection';
import { SkillsPipeline } from './components/SkillsPipeline';
import { AboutSection } from './components/AboutSection';
import { FooterContact } from './components/FooterContact';
import { ProjectModal } from './components/ProjectModal';
import { PORTFOLIO_PROJECTS } from './data/projects';
import { PortfolioProject } from './types/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const featuredProjects = useMemo(() => {
    const ids = [
      'mahoraga-jjk',
      'dragon-sculpt',
      'enma-inverted-spear',
      'harmphacy-scene',
    ];
    return PORTFOLIO_PROJECTS.filter((p) => ids.includes(p.id));
  }, []);

  const handlePrevProject = useCallback(() => {
    if (!selectedProject) return;
    const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const prevIdx =
      (idx - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
    setSelectedProject(PORTFOLIO_PROJECTS[prevIdx]);
  }, [selectedProject]);

  const handleNextProject = useCallback(() => {
    if (!selectedProject) return;
    const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (idx + 1) % PORTFOLIO_PROJECTS.length;
    setSelectedProject(PORTFOLIO_PROJECTS[nextIdx]);
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-[#0b0d10] text-slate-100">
      <Navbar />

      <main>
        <Hero
          featuredProjects={featuredProjects}
          onSelectProject={setSelectedProject}
        />
        <ProjectGallery onSelectProject={setSelectedProject} />
        <TechnicalGuideSection />
        <SkillsPipeline />
        <AboutSection />
      </main>

      <FooterContact />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />
    </div>
  );
}

export default App;
