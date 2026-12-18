import { Box, Film, Layers, Palette } from 'lucide-react';
import { PortfolioProject } from '../types/portfolio';

interface ProjectArtworkProps {
  project: PortfolioProject;
  compact?: boolean;
}

export function ProjectArtwork({ project, compact = false }: ProjectArtworkProps) {
  if (project.image) {
    const isPortrait = project.aspectHint === 'portrait';
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#12151c]">
        {/* Subtle studio backdrop behind portrait renders */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(124,92,255,0.14),transparent_68%)]" />
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
            isPortrait ? 'object-contain p-2' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  if (project.placeholderVariant === 'glb-scene') {
    return (
      <div className="bg-viewport-grid-fine relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0e1218] px-5 pb-4 pt-12">
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#22d3ee]/16 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#7c5cff]/18 blur-2xl" />

        <div className="relative my-auto flex flex-col items-center justify-center">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#22d3ee]/35 bg-[#141820]/90 shadow-[0_0_32px_rgba(34,211,238,0.18)] transition-transform duration-500 group-hover:scale-105 group-hover:border-[#22d3ee]/70">
            <svg
              viewBox="0 0 80 80"
              className="h-12 w-12 text-[#22d3ee]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <polygon points="40,8 70,24 70,56 40,72 10,56 10,24" className="opacity-85" />
              <polyline points="10,24 40,40 70,24" className="opacity-80" />
              <line x1="40" y1="40" x2="40" y2="72" className="opacity-80" />
              <polygon
                points="40,18 57,28 57,50 40,60 23,50 23,28"
                stroke="#7c5cff"
                strokeDasharray="3 3"
              />
            </svg>
            <Box className="absolute -bottom-2 -right-2 h-6 w-6 rounded-md border border-[#242c3c] bg-[#0b0d10] p-1 text-[#7c5cff]" />
          </div>
          {!compact && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
              <span className="font-mono-tech rounded border border-[#22d3ee]/35 bg-[#22d3ee]/10 px-2 py-0.5 text-[10px] font-semibold text-[#22d3ee]">
                harmphacy.glb
              </span>
              <span className="font-mono-tech text-[10px] text-slate-300">
                93 Mesh • 27 PBR Mat
              </span>
            </div>
          )}
        </div>

        <div className="relative flex items-center justify-between border-t border-[#242c3c]/80 pt-2.5 text-[11px] text-slate-400">
          <span>Three.js İnteraktif Sahne</span>
          <span className="font-medium text-[#22d3ee]">360° Önizle →</span>
        </div>
      </div>
    );
  }

  if (project.placeholderVariant === 'krita-concept') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0d1016] px-5 pb-4 pt-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(124,92,255,0.22),transparent_60%)]" />
        <div className="bg-viewport-grid-fine pointer-events-none absolute inset-0 opacity-35" />

        {/* Stylized Knight Silhouette Vector Emblem */}
        <div className="relative my-auto flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 180 120"
            className="h-24 w-40 drop-shadow-[0_0_20px_rgba(124,92,255,0.35)] transition-transform duration-500 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M90 14 L106 32 L134 26 L122 50 L146 62 L114 70 L108 106 L90 92 L72 106 L66 70 L34 62 L58 50 L46 26 L74 32 Z"
              fill="#0b0d10"
              stroke="#e2e8f0"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M77 44 L103 44 L96 50 L84 50 Z" fill="#22d3ee" />
            <path
              d="M28 84 L152 44"
              stroke="#7c5cff"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="6 4"
            />
          </svg>
          {!compact && (
            <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
              <span className="font-mono-tech inline-flex items-center gap-1 rounded border border-[#7c5cff]/40 bg-[#7c5cff]/10 px-2 py-0.5 text-[10px] font-semibold text-[#c4b5fd]">
                <Palette className="h-3 w-3" /> KRITA • .KRA
              </span>
              <span className="font-mono-tech text-[10px] text-slate-400">
                3508×2480 • 300 DPI
              </span>
            </div>
          )}
        </div>

        <div className="relative flex items-center justify-between border-t border-[#242c3c]/80 pt-2.5 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Layers className="h-3 w-3 text-[#7c5cff]" /> 3 Katman • Yer Tutucu
          </span>
          <span className="text-slate-300">Detayı Gör →</span>
        </div>
      </div>
    );
  }

  // short-film-wip: Snow & Fire 26-Day Cinematic WIP
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0e1118] px-5 pb-4 pt-12">
      <div className="pointer-events-none absolute -left-8 top-0 h-full w-1/2 bg-gradient-to-br from-[#22d3ee]/16 via-transparent to-transparent" />
      <div className="pointer-events-none absolute -right-8 top-0 h-full w-1/2 bg-gradient-to-bl from-[#7c5cff]/22 via-amber-500/10 to-transparent" />

      {/* Dual Snow & Fire Emblem */}
      <div className="relative my-auto flex flex-col items-center justify-center gap-3">
        <div className="flex items-center justify-center gap-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#22d3ee]/35 bg-[#0b0d10]/80 shadow-[0_0_24px_rgba(34,211,238,0.18)] transition-transform duration-300 group-hover:-translate-x-1">
            <svg
              viewBox="0 0 48 48"
              className="h-8 w-8 text-[#22d3ee]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <line x1="24" y1="6" x2="24" y2="42" />
              <line x1="8" y1="15" x2="40" y2="33" />
              <line x1="40" y1="15" x2="8" y2="33" />
              <polygon points="24,14 33,19 33,29 24,34 15,29 15,19" />
            </svg>
          </div>

          <div className="h-10 w-px bg-gradient-to-b from-transparent via-[#242c3c] to-transparent" />

          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#7c5cff]/40 bg-[#0b0d10]/80 shadow-[0_0_24px_rgba(124,92,255,0.22)] transition-transform duration-300 group-hover:translate-x-1">
            <svg
              viewBox="0 0 48 48"
              className="h-8 w-8 text-[#a78bfa]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M24 6 C30 15, 37 21, 35 31 C33 38, 28 42, 24 42 C18 42, 13 36, 13 29 C13 21, 19 15, 24 6 Z" />
              <path
                d="M24 20 C27 25, 29 29, 28 34 C27 37, 25 38, 24 38 C21 38, 19 35, 20 30 C20 27, 22 24, 24 20 Z"
                stroke="#22d3ee"
              />
            </svg>
          </div>
        </div>

        {!compact && (
          <div className="flex items-center gap-2">
            <span className="font-mono-tech inline-flex items-center gap-1 rounded border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
              <Film className="h-3 w-3" /> 26 GÜNLÜK TAKVİM
            </span>
          </div>
        )}
      </div>

      {/* Mini timeline bar */}
      <div className="relative border-t border-[#242c3c]/80 pt-2.5">
        <div className="mb-1 flex items-center justify-between text-[10px] text-slate-400">
          <span>Kar &amp; Ateş Sinematik Konsept</span>
          <span className="font-mono-tech text-slate-300">05:00 DK</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1a202c]">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#22d3ee] via-[#7c5cff] to-amber-400" />
        </div>
      </div>
    </div>
  );
}
