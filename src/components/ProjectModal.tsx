import { useEffect, useState, lazy, Suspense } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
  FileCode2,
  CalendarDays,
  Layers,
  Box,
  Image as ImageIcon,
} from 'lucide-react';
import { PortfolioProject } from '../types/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

const HarmphacyViewer = lazy(() => import('./HarmphacyViewer'));

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectModalProps) {
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [stageView, setStageView] = useState<'3d' | 'image'>('3d');

  // Reset gallery tab, stage view & zoom when switching project
  useEffect(() => {
    setActiveGalleryIdx(0);
    setZoomed(false);
    setStageView(project?.glbUrl ? '3d' : 'image');
  }, [project?.id, project?.glbUrl]);

  // Lock body scroll & bind keyboard navigation
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const hasGallery = Boolean(project.gallery && project.gallery.length > 0);
  const activeImage = hasGallery
    ? project.gallery![activeGalleryIdx]?.src ?? project.image
    : project.image;
  const activeCaption = hasGallery
    ? project.gallery![activeGalleryIdx]?.caption
    : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0d10]/88 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="animate-modal-in relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#242c3c] bg-[#141820] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242c3c] bg-[#0e1218] px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg border border-[#7c5cff]/40 bg-[#7c5cff]/15 px-2.5 py-1 text-xs font-semibold text-[#c4b5fd]">
              {project.category}
            </span>
            <h2
              id="modal-project-title"
              className="font-display text-lg font-bold text-white sm:text-xl"
            >
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#242c3c] bg-[#141820] text-slate-300 transition-colors hover:border-[#22d3ee]/60 hover:text-white"
              aria-label="Önceki proje"
              title="Önceki proje (←)"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#242c3c] bg-[#141820] text-slate-300 transition-colors hover:border-[#22d3ee]/60 hover:text-white"
              aria-label="Sonraki proje"
              title="Sonraki proje (→)"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#242c3c] bg-[#141820] text-slate-300 transition-colors hover:border-rose-500/60 hover:text-rose-300"
              aria-label="Modalı kapat"
              title="Kapat (Esc)"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Grid */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Left Visual / Interactive 3D Stage */}
          <div className="border-b border-[#242c3c] bg-[#0b0d10] p-4 sm:p-6 lg:col-span-8 lg:border-b-0 lg:border-r">
            {project.glbUrl && activeImage && (
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStageView('3d')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                    stageView === '3d'
                      ? 'border-[#22d3ee]/60 bg-[#22d3ee]/15 text-[#22d3ee]'
                      : 'border-[#242c3c] bg-[#141820] text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  <span>3D İnteraktif Model</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStageView('image')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                    stageView === 'image'
                      ? 'border-[#7c5cff]/60 bg-[#7c5cff]/15 text-[#c4b5fd]'
                      : 'border-[#242c3c] bg-[#141820] text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>2D Viewport Render</span>
                </button>
              </div>
            )}

            {project.glbUrl && stageView === '3d' ? (
              <Suspense
                fallback={
                  <div className="flex h-[380px] w-full flex-col items-center justify-center rounded-xl border border-[#242c3c] bg-[#0c0f15] sm:h-[480px]">
                    <Box className="mb-3 h-7 w-7 animate-pulse text-[#22d3ee]" />
                    <p className="font-mono-tech text-xs text-slate-400">
                      3D Görüntüleyici Modülü Başlatılıyor...
                    </p>
                  </div>
                }
              >
                <HarmphacyViewer
                  glbUrl={project.glbUrl}
                  mode={project.glbMode ?? 'room'}
                  expectedBytes={project.glbSizeBytes}
                />
              </Suspense>
            ) : activeImage ? (
              <div className="flex flex-col gap-3">
                <div className="relative flex h-[340px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#242c3c] bg-[#10131a] sm:h-[480px]">
                  <img
                    src={activeImage}
                    alt={project.title}
                    onClick={() => setZoomed((z) => !z)}
                    className={`max-h-full max-w-full cursor-zoom-in object-contain transition-transform duration-300 ${
                      zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-[#242c3c] bg-[#0b0d10]/85 px-2.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur transition-colors hover:border-[#22d3ee]/60 hover:text-[#22d3ee]"
                  >
                    {zoomed ? (
                      <>
                        <ZoomOut className="h-3.5 w-3.5" /> Uzaklaştır
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-3.5 w-3.5" /> Yakınlaştır
                      </>
                    )}
                  </button>
                </div>

                {activeCaption && (
                  <p className="font-mono-tech text-xs text-slate-400">
                    {activeCaption}
                  </p>
                )}

                {/* Multi-render switcher */}
                {hasGallery && project.gallery!.length > 1 && (
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {project.gallery!.map((item, idx) => {
                      const isSelected = idx === activeGalleryIdx;
                      return (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => {
                            setActiveGalleryIdx(idx);
                            setZoomed(false);
                          }}
                          className={`flex items-center gap-3 rounded-xl border p-2 text-left transition-all ${
                            isSelected
                              ? 'border-[#22d3ee] bg-[#22d3ee]/10 text-white'
                              : 'border-[#242c3c] bg-[#141820] text-slate-300 hover:border-slate-500'
                          }`}
                        >
                          <img
                            src={item.src}
                            alt={item.label}
                            className="h-12 w-16 rounded-lg border border-[#242c3c] bg-[#0b0d10] object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold">
                              {item.label}
                            </p>
                            <p className="mt-0.5 truncate text-[11px] text-slate-400">
                              Görünüm {idx + 1}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              /* Expanded Placeholder Stage for Krita / Short Film WIP */
              <div className="flex flex-col gap-5">
                <div className="h-[280px] overflow-hidden rounded-xl border border-[#242c3c] sm:h-[320px]">
                  <ProjectArtwork project={project} />
                </div>

                {project.milestones && (
                  <div className="rounded-xl border border-[#242c3c] bg-[#141820] p-4 sm:p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-display flex items-center gap-2 text-sm font-semibold text-white">
                        <CalendarDays className="h-4 w-4 text-[#22d3ee]" />
                        26 Günlük Üretim Takvimi
                      </h3>
                      <span className="font-mono-tech text-[11px] text-amber-300">
                        Aktif Geliştirme (WIP)
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {project.milestones.map((ms) => (
                        <div
                          key={ms.phase}
                          className="rounded-xl border border-[#242c3c] bg-[#0b0d10] p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-white">
                              {ms.phase}
                            </span>
                            <span className="font-mono-tech shrink-0 rounded bg-[#7c5cff]/20 px-2 py-0.5 text-[10px] text-[#c4b5fd]">
                              {ms.days}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                            {ms.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.layerNotes && (
                  <div className="rounded-xl border border-[#242c3c] bg-[#141820] p-4 sm:p-5">
                    <h3 className="font-display mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                      <Layers className="h-4 w-4 text-[#7c5cff]" />
                      Krita Katman Yapısı (.kra)
                    </h3>
                    <div className="space-y-2">
                      {project.layerNotes.map((note) => (
                        <div
                          key={note}
                          className="font-mono-tech flex items-center gap-2.5 rounded-lg border border-[#242c3c] bg-[#0b0d10] px-3 py-2 text-xs text-slate-300"
                        >
                          <span className="h-2 w-2 rounded-full bg-[#22d3ee]" />
                          {note}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Metadata Sidebar */}
          <aside className="flex flex-col justify-between gap-6 p-5 sm:p-6 lg:col-span-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                  Proje Özeti
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {project.fullDesc}
                </p>
              </div>

              <div className="rounded-xl border border-[#242c3c] bg-[#0b0d10] p-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <FileCode2 className="h-4 w-4 text-[#22d3ee]" />
                  <span>Kaynak Dosya &amp; Durum</span>
                </div>
                <p className="font-mono-tech mt-1.5 break-all text-xs text-white">
                  {project.sourceFile}
                </p>
                <div className="mt-2 flex items-center justify-between border-t border-[#242c3c]/80 pt-2 text-[11px] text-slate-400">
                  <span>Durum: {project.status}</span>
                  <span>Yıl: {project.year}</span>
                </div>
              </div>

              <div>
                <h3 className="font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                  Öne Çıkan Detaylar
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                  Araçlar &amp; Teknikler
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono-tech rounded-lg border border-[#242c3c] bg-[#0b0d10] px-2.5 py-1 text-xs text-slate-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#242c3c] pt-4 text-xs text-slate-500">
              Woncs • Eskişehir Teknik Üniversitesi 3D Art &amp; Cinematics
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
