import { User, Box, Clapperboard, Gamepad2, ArrowRight } from 'lucide-react';
import { SKILL_GROUPS } from '../data/skills';

const ICON_MAP: Record<string, typeof User> = {
  'character-anatomy': User,
  'prop-pbr': Box,
  'cinematics-animation': Clapperboard,
  'engines-2d': Gamepad2,
};

const PIPELINE_STEPS = [
  '2D Konsept (Krita)',
  'High-Poly Sculpt',
  'Retopology & UV',
  'PBR & Lookdev',
  'Rig & Weight Paint',
  'UE5 / Sinematik',
];

export function SkillsPipeline() {
  return (
    <section
      id="skills"
      className="relative border-b border-[#242c3c]/70 bg-[#0b0d10] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute right-0 top-12 h-72 w-72 rounded-full bg-[#7c5cff]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono-tech inline-block rounded-full border border-[#242c3c] bg-[#141820] px-3 py-1 text-xs font-medium text-[#c4b5fd]">
            TEKNİK ALTYAPI
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Yetkinlikler &amp; Üretim Hattı
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
            Konsept eskizden oyun motoruna hazır, riglenmiş ve PBR dokulu 3D
            varlıklara uzanan modüler üretim disiplini.
          </p>
        </div>

        {/* 4 Core Skill Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICON_MAP[group.id] ?? Box;
            const isPurple = group.accent === 'purple';

            return (
              <div
                key={group.id}
                className="group relative overflow-hidden rounded-2xl border border-[#242c3c] bg-[#141820] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-slate-600"
              >
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-3xl transition-opacity duration-300 opacity-30 group-hover:opacity-60 ${
                    isPurple ? 'bg-[#7c5cff]/35' : 'bg-[#22d3ee]/30'
                  }`}
                />

                <div className="relative flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                      isPurple
                        ? 'border-[#7c5cff]/40 bg-[#7c5cff]/12 text-[#c4b5fd]'
                        : 'border-[#22d3ee]/40 bg-[#22d3ee]/12 text-[#22d3ee]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="relative mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-[#242c3c]/90 bg-[#0b0d10]/85 px-3 py-2 text-xs font-medium text-slate-200"
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isPurple ? 'bg-[#7c5cff]' : 'bg-[#22d3ee]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Horizontal Pipeline Strip */}
        <div className="mt-8 rounded-2xl border border-[#242c3c] bg-[#141820]/85 p-5">
          <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-wider text-slate-400">
            Uçtan Uca Üretim Akışı (Pipeline)
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {PIPELINE_STEPS.map((step, index) => (
              <div key={step} className="flex items-center gap-2">
                <span className="font-mono-tech rounded-lg border border-[#242c3c] bg-[#0b0d10] px-3 py-1.5 text-xs font-medium text-slate-200">
                  <span className="mr-1.5 text-[#22d3ee]">0{index + 1}.</span>
                  {step}
                </span>
                {index < PIPELINE_STEPS.length - 1 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 text-slate-500 sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
