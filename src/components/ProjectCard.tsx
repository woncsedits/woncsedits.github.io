import { Box, Images, ArrowUpRight } from 'lucide-react';
import { PortfolioProject } from '../types/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

const STATUS_BADGE_CLASS: Record<PortfolioProject['status'], string> = {
  Tamamlandı: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  WIP: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  'İnteraktif 3D': 'border-[#22d3ee]/40 bg-[#22d3ee]/10 text-[#22d3ee]',
  Konsept: 'border-[#7c5cff]/40 bg-[#7c5cff]/15 text-[#c4b5fd]',
};

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const renderCount = project.gallery?.length ?? 0;

  return (
    <article
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`${project.title} projesini incele`}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#242c3c] bg-[#141820] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7c5cff]/70 hover:shadow-[0_14px_38px_rgba(124,92,255,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee]"
    >
      {/* Visual Preview Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#242c3c] bg-[#0e1117]">
        <ProjectArtwork project={project} />

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-lg border border-[#242c3c] bg-[#0b0d10]/85 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md">
            {project.category}
          </span>

          <div className="flex items-center gap-1.5">
            {renderCount > 1 && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#242c3c] bg-[#0b0d10]/85 px-2 py-1 text-[11px] font-medium text-[#22d3ee] backdrop-blur-md">
                <Images className="h-3 w-3" />
                {renderCount}
              </span>
            )}
            {project.glbUrl && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#22d3ee]/40 bg-[#0b0d10]/85 px-2 py-1 text-[11px] font-medium text-[#22d3ee] backdrop-blur-md">
                <Box className="h-3 w-3" />
                3D
              </span>
            )}
          </div>
        </div>

        {/* Hover Overlay Prompt */}
        <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#0b0d10]/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1 rounded-lg border border-[#242c3c] bg-[#141820]/95 px-2.5 py-1 text-xs font-medium text-white shadow-md">
            {project.glbUrl ? '3D Sahneyi Aç' : 'Büyük Görünüm'}
            <ArrowUpRight className="h-3.5 w-3.5 text-[#22d3ee]" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-[#22d3ee]">
            {project.title}
          </h3>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
              STATUS_BADGE_CLASS[project.status]
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-400">
          {project.shortDesc}
        </p>

        {/* Tool Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#242c3c]/70 pt-3.5">
          {project.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="font-mono-tech rounded-md border border-[#242c3c] bg-[#0b0d10] px-2 py-0.5 text-[11px] text-slate-300"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
