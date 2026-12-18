import { GraduationCap, Target, Film, Cpu } from 'lucide-react';

const ABOUT_CARDS = [
  {
    icon: GraduationCap,
    label: 'Eğitim',
    value: 'Eskişehir Teknik Üniversitesi',
    accent: 'text-[#22d3ee]',
  },
  {
    icon: Target,
    label: 'Hedef Roller',
    value: '3D Character, Prop Artist & Cinematics',
    accent: 'text-[#c4b5fd]',
  },
  {
    icon: Film,
    label: 'Güncel Üretim',
    value: '5 Dakikalık 3D Animasyon Kısa Film',
    accent: 'text-[#22d3ee]',
  },
  {
    icon: Cpu,
    label: 'Ana Yazılım Hattı',
    value: 'Blender • Unreal Engine 5 • Krita',
    accent: 'text-[#c4b5fd]',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[#242c3c]/70 bg-[#0b0d10] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-[#22d3ee]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Bio Narrative */}
        <div className="lg:col-span-6">
          <span className="font-mono-tech inline-block rounded-full border border-[#242c3c] bg-[#141820] px-3 py-1 text-xs font-medium text-[#22d3ee]">
            PROFİL &amp; VİZYON
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hakkımda &amp; Hedefler
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            <p>
              Ben <span className="font-semibold text-white">Woncs</span>. Eskişehir
              Teknik Üniversitesi&apos;nde eğitimime devam ederken stilize 3D karakter
              sanatı, hard-surface/organik prop modelleme ve sinematik sahne anlatımı
              alanlarında uzmanlaşıyorum.
            </p>
            <p>
              Oyun stüdyolarında{' '}
              <span className="font-medium text-[#22d3ee]">3D Character Artist</span>,{' '}
              <span className="font-medium text-[#22d3ee]">Prop Artist</span> ve{' '}
              <span className="font-medium text-[#c4b5fd]">Cinematics</span>{' '}
              rollerini hedefliyorum. Ürettiğim varlıkların yalnızca ilk bakışta güçlü
              bir silüete sahip olmasını değil; retopology, UV açılımı, weight
              painting ve PBR shader disipliniyle gerçek zamanlı motorlara sorunsuz
              entegre edilmesini önceliklendiriyorum.
            </p>
            <p>
              Şu anda aktif olarak kar ve ateş temalı, 26 günlük üretim takvimiyle
              planladığım{' '}
              <span className="font-medium text-white">
                5 dakikalık bir 3D animasyon kısa film
              </span>{' '}
              üzerinde çalışarak rigging, ışıklandırma ve sinematik kurgu kaslarımı
              tek bir bütünleşik projede ileri taşıyorum.
            </p>
          </div>
        </div>

        {/* Structured Info Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          {ABOUT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl border border-[#242c3c] bg-[#141820] p-5 transition-all duration-300 hover:border-[#7c5cff]/55"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#242c3c] bg-[#0b0d10]">
                  <Icon className={`h-5 w-5 ${card.accent}`} />
                </div>
                <p className="font-mono-tech mt-4 text-[11px] uppercase tracking-wider text-slate-400">
                  {card.label}
                </p>
                <p className="font-display mt-1 text-base font-semibold text-white">
                  {card.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
