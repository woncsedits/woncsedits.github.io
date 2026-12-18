import { BookOpen, Sparkles, FileText, ExternalLink, Layers, Bone, Film, Cpu } from 'lucide-react';

interface GuideBookItem {
  id: string;
  title: string;
  chapters: string;
  summary: string;
  accent: 'purple' | 'cyan';
  icon: typeof Layers;
}

const GUIDE_BOOKS: GuideBookItem[] = [
  {
    id: 'book-1',
    title: 'Kitap I — Modelleme & UE5',
    chapters: 'Bölüm 1–12',
    summary:
      'Stilize karakter üretimi, Sculpt, Retopo, UV/Texel Density, Baking, Custom Vertex Normals Cel-Shading ve Geometry Nodes.',
    accent: 'purple',
    icon: Layers,
  },
  {
    id: 'book-2',
    title: 'Kitap II — Rigging Mühendisliği',
    chapters: 'Bölüm 13–24',
    summary:
      'DEF/MCH/ORG/CTRL 4 katmanlı mimari, IK/FK, Drivers, Weight Paint, Corrective Shape Keys ve Pose Library.',
    accent: 'cyan',
    icon: Bone,
  },
  {
    id: 'book-3',
    title: 'Kitap III — Animasyon & Sinematik',
    chapters: 'Bölüm 25–36',
    summary:
      '12 prensip, Combat, Lip-Sync, kamera dili, aydınlatma ve UE5 Sequencer.',
    accent: 'purple',
    icon: Film,
  },
  {
    id: 'book-4',
    title: 'Kitap IV — Genişletilmiş Alanlar',
    chapters: 'Bölüm 37–48',
    summary:
      'Modüler grid, Trim Sheet, PBR, AgX, Mantaflow, Rigid Body, GPv3, VSE ve Python (bpy) otomasyonu.',
    accent: 'cyan',
    icon: Cpu,
  },
];

const PDF_PATH = '/assets/Blender_3D_Tam_Kulliyat_4_Kitap_48_Bolum.pdf';

export function TechnicalGuideSection() {
  return (
    <section
      id="guide"
      className="relative border-b border-[#242c3c]/70 bg-[#0b0d10] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute left-1/4 top-12 h-72 w-72 rounded-full bg-[#22d3ee]/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-8 h-72 w-72 rounded-full bg-[#7c5cff]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow & Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#242c3c] bg-[#141820] px-3 py-1 text-xs font-medium text-[#22d3ee]">
              <BookOpen className="h-3.5 w-3.5" />
              TEKNİK KILAVUZ &amp; ÜRETİM STANDARTLARI
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Teknik Kılavuz &amp; Üretim Standartları
            </h2>
          </div>
        </div>

        {/* Main Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#242c3c] bg-[#141820] p-6 shadow-2xl shadow-black/40 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7c5cff]/14 blur-[110px]" />

          {/* Card Header */}
          <div className="relative flex flex-col justify-between gap-6 border-b border-[#242c3c] pb-7 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#7c5cff]/40 bg-[#7c5cff]/15 px-3 py-1 text-xs font-semibold text-[#c4b5fd]">
                <Sparkles className="h-3.5 w-3.5 text-[#22d3ee]" />
                <span>AI Destekli Kişisel Kılavuz</span>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Blender 3D: Tam Külliyat (4 Kitap / 48 Bölüm / 349 Sayfa)
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Bu kapsamlı başvuru kaynağı, 3D modelleme, rigging, animasyon ve
                oyun motoru entegrasyonundaki öğrenme ve üretim sürecimi
                hızlandırmak amacıyla{' '}
                <span className="font-medium text-white">
                  yapay zekâ (AI) desteğiyle oluşturulmuş
                </span>{' '}
                ve Woncs çalışma hattında{' '}
                <span className="font-medium text-[#22d3ee]">
                  kişisel bir teknik kılavuz
                </span>{' '}
                olarak kullanılmaktadır.
              </p>
            </div>

            {/* PDF Action CTA */}
            <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
              <a
                href={PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#6344e6] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,92,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(124,92,255,0.55)]"
              >
                <FileText className="h-4 w-4" />
                <span>PDF Kılavuzu İncele</span>
                <ExternalLink className="h-4 w-4 text-[#22d3ee] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <span className="font-mono-tech text-[11px] text-slate-400">
                4 Kitap • 349 Sayfa • ~34.4 MB PDF
              </span>
            </div>
          </div>

          {/* 4 Books Grid */}
          <div className="relative mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
            {GUIDE_BOOKS.map((book) => {
              const Icon = book.icon;
              const isPurple = book.accent === 'purple';

              return (
                <div
                  key={book.id}
                  className="group rounded-2xl border border-[#242c3c] bg-[#0b0d10]/85 p-5 transition-all duration-300 hover:border-slate-600"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                          isPurple
                            ? 'border-[#7c5cff]/40 bg-[#7c5cff]/12 text-[#c4b5fd]'
                            : 'border-[#22d3ee]/40 bg-[#22d3ee]/12 text-[#22d3ee]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h4 className="font-display text-base font-semibold text-white">
                        {book.title}
                      </h4>
                    </div>

                    <span
                      className={`font-mono-tech shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                        isPurple
                          ? 'border-[#7c5cff]/35 bg-[#7c5cff]/10 text-[#c4b5fd]'
                          : 'border-[#22d3ee]/35 bg-[#22d3ee]/10 text-[#22d3ee]'
                      }`}
                    >
                      {book.chapters}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {book.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
