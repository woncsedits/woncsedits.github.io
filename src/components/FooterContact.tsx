import { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Box,
  Github,
  Linkedin,
  Globe,
  ExternalLink,
} from 'lucide-react';

const EMAIL = 'woncsedits@gmail.com';

const SOCIAL_PLACEHOLDERS = [
  {
    name: 'ArtStation',
    handle: 'ArtStation Portfolyo',
    href: '#contact',
    icon: Globe,
    note: 'Profil bağlantısı eklenecek',
  },
  {
    name: 'GitHub',
    handle: 'GitHub Depoları',
    href: '#contact',
    icon: Github,
    note: 'Profil bağlantısı eklenecek',
  },
  {
    name: 'LinkedIn',
    handle: 'LinkedIn Profili',
    href: '#contact',
    icon: Linkedin,
    note: 'Profil bağlantısı eklenecek',
  },
];

export function FooterContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer id="contact" className="relative bg-[#0b0d10] pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Contact Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#242c3c] bg-[#141820] p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#7c5cff]/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#22d3ee]/15 blur-[100px]" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono-tech inline-block rounded-full border border-[#242c3c] bg-[#0b0d10] px-3 py-1 text-xs font-medium text-[#22d3ee]">
                İŞ BİRLİĞİ &amp; İLETİŞİM
              </span>
              <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Birlikte Çalışalım
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Stüdyo başvuruları, 3D karakter/prop üretimi veya sinematik proje iş
                birlikleri için doğrudan e-posta üzerinden ulaşabilirsiniz.
              </p>

              {/* Email Action Row */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#6344e6] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,92,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(124,92,255,0.55)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{EMAIL}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                    copied
                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                      : 'border-[#242c3c] bg-[#0b0d10] text-slate-200 hover:border-[#22d3ee]/60 hover:text-white'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#22d3ee]" />
                      <span>Kopyala</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Media Placeholders */}
            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                Sosyal &amp; Portfolyo Bağlantıları
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                {SOCIAL_PLACEHOLDERS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      title={`${social.name} — ${social.note}`}
                      className="group flex items-center justify-between rounded-xl border border-[#242c3c] bg-[#0b0d10]/85 px-4 py-3 transition-all duration-200 hover:border-[#22d3ee]/55 hover:bg-[#0b0d10]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#242c3c] bg-[#141820] text-slate-300 transition-colors group-hover:text-[#22d3ee]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {social.name}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {social.note}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#22d3ee]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#242c3c]/70 pt-8 text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2">
            <Box className="h-4 w-4 text-[#7c5cff]" />
            <span className="font-display font-semibold text-slate-200">
              Woncs.3D
            </span>
            <span className="text-slate-600">•</span>
            <span>3D Character, Prop Artist &amp; Cinematics</span>
          </div>

          <p className="font-mono-tech text-slate-400">© 2026 Woncs</p>
        </div>
      </div>
    </footer>
  );
}
