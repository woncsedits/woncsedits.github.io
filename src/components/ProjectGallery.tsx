import { useState, useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import { PROJECT_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/projects';
import { PortfolioProject, ProjectCategory } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectGalleryProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function ProjectGallery({ onSelectProject }: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Tümü');

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      Tümü: PORTFOLIO_PROJECTS.length,
      Karakter: 0,
      'Yaratık & Prop': 0,
      '3D Sahne': 0,
      '2D & Sinematik': 0,
    };
    for (const p of PORTFOLIO_PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Tümü') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative border-b border-[#242c3c]/70 bg-[#0b0d10] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#242c3c] bg-[#141820] px-3 py-1 text-xs font-medium text-[#22d3ee]">
              <Sparkles className="h-3.5 w-3.5" />
              Seçili Çalışmalar
            </div>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Proje Galerisi
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Karakter sculpt çalışmalarından PBR prop setlerine, interaktif 3D
              sahnelerden 2D/sinematik projelere kadar üretim arşivim. Detayları ve
              büyük görselleri incelemek için kartlara tıklayın.
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Proje kategorileri"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'border-[#7c5cff] bg-gradient-to-r from-[#7c5cff]/25 to-[#22d3ee]/15 text-white shadow-[0_0_20px_rgba(124,92,255,0.22)]'
                    : 'border-[#242c3c] bg-[#141820] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono-tech rounded-md px-1.5 py-0.5 text-[11px] ${
                    isActive
                      ? 'bg-[#0b0d10]/80 text-[#22d3ee]'
                      : 'bg-[#0b0d10] text-slate-400'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
