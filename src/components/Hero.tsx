import { useState } from 'react';
import { ArrowDownRight, Box, Layers, Sparkles, Maximize2 } from 'lucide-react';
import { PortfolioProject } from '../types/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface HeroProps {
  featuredProjects: PortfolioProject[];
  onSelectProject: (project: PortfolioProject) => void;
}

export function Hero({ featuredProjects, onSelectProject }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentProject = featuredProjects[activeIndex] ?? featuredProjects[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#242c3c]/70 bg-[#0b0d10] pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      {/* Ambient Background Grid & Glows */}
      <div className="bg-viewport-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-24 -left-20 h-96 w-96 rounded-full bg-[#7c5cff]/18 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-[#22d3ee]/14 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column — Copy & CTAs */}
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#242c3c] bg-[#141820]/90 px-3.5 py-1.5 text-xs font-medium text-slate-300 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22d3ee] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22d3ee]" />
            </span>
            <span>Eskişehir Teknik Üniversitesi • 3D Art &amp; Cinematics</span>
          </div>

          <h1 className="font-display text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Woncs —{' '}
            <span className="bg-gradient-to-r from-[#7c5cff] via-[#a78bfa] to-[#22d3ee] bg-clip-text text-transparent">
              Stilize 3D Karakter &amp; Prop Sanatçısı
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            <span className="font-medium text-white">Blender</span> ve{' '}
            <span className="font-medium text-white">Unreal Engine 5</span> odaklı stilize
            karakter modelleme, organik/hard-surface prop üretimi ve sinematik hikâye
            anlatımı üzerine çalışıyorum. Sculpting&apos;den retopology&apos;ye, PBR
            materyal kurulumundan gerçek zamanlı lookdev ve sahne yönetimine kadar
            oyun stüdyosu standartlarında varlıklar geliştiriyorum.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#6344e6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_26px_rgba(124,92,255,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(124,92,255,0.55)]"
            >
              Projeleri İncele
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#242c3c] bg-[#141820] px-6 py-3.5 text-sm font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22d3ee]/60 hover:text-white hover:shadow-[0_0_22px_rgba(34,211,238,0.16)]"
            >
              İletişime Geç
            </a>
          </div>

          {/* Pipeline Quick Metrics */}
          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-[#242c3c]/80 pt-7 sm:max-w-lg">
            <div>
              <p className="font-mono-tech text-xs text-slate-400">ANA HAT</p>
              <p className="mt-1 text-sm font-semibold text-white">Blender &amp; UE5</p>
            </div>
            <div>
              <p className="font-mono-tech text-xs text-slate-400">ODAK</p>
              <p className="mt-1 text-sm font-semibold text-[#22d3ee]">Karakter &amp; Prop</p>
            </div>
            <div>
              <p className="font-mono-tech text-xs text-slate-400">AKTİF PROJE</p>
              <p className="mt-1 text-sm font-semibold text-[#a78bfa]">5 Dk Kısa Film</p>
            </div>
          </div>
        </div>

        {/* Right Column — Interactive Viewport Showcase */}
        {currentProject && (
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-[#242c3c] bg-[#141820] p-3 shadow-2xl shadow-black/60">
              {/* Viewport Top Bar */}
              <div className="mb-3 flex items-center justify-between border-b border-[#242c3c] pb-2.5 px-1">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#7c5cff]" />
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                    VIEWPORT VİTRİNİ
                  </span>
                </div>
                <span className="font-mono-tech rounded border border-[#242c3c] bg-[#0b0d10] px-2 py-0.5 text-[11px] text-[#22d3ee]">
                  {currentProject.category}
                </span>
              </div>

              {/* Featured Preview Frame */}
              <button
                type="button"
                onClick={() => onSelectProject(currentProject)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#242c3c] bg-[#0b0d10] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7c5cff]"
              >
                <ProjectArtwork project={currentProject} compact />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d10]/90 via-transparent to-transparent" />

                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-[#242c3c] bg-[#0b0d10]/80 text-slate-200 opacity-85 backdrop-blur transition-all duration-200 group-hover:border-[#22d3ee]/60 group-hover:text-[#22d3ee] group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-base font-semibold text-white">
                      {currentProject.title}
                    </h2>
                    {currentProject.glbUrl ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#22d3ee]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#22d3ee] border border-[#22d3ee]/30">
                        <Box className="h-3 w-3" /> 3D İnteraktif
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#7c5cff]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#c4b5fd] border border-[#7c5cff]/30">
                        <Sparkles className="h-3 w-3" /> İncele
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-slate-300">
                    {currentProject.shortDesc}
                  </p>
                </div>
              </button>

              {/* Quick Switcher Strip */}
              <div className="mt-3 grid grid-cols-4 gap-2">
                {featuredProjects.slice(0, 4).map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-[11px] font-medium transition-all ${
                        isActive
                          ? 'border-[#7c5cff] bg-[#7c5cff]/15 text-white shadow-[0_0_12px_rgba(124,92,255,0.25)]'
                          : 'border-[#242c3c] bg-[#0b0d10]/70 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                      }`}
                    >
                      <Layers className="h-3 w-3 shrink-0 text-[#22d3ee]" />
                      <span className="truncate">{item.title.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
