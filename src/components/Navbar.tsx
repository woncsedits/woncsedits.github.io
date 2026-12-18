import { useState, useEffect } from 'react';
import { Box, Menu, X, Mail } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Projeler', href: '#projects' },
  { label: 'Kılavuz', href: '#guide' },
  { label: 'Yetkinlikler', href: '#skills' },
  { label: 'Hakkımda', href: '#about' },
  { label: 'İletişim', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#242c3c] bg-[#0b0d10]/85 backdrop-blur-xl shadow-lg shadow-black/30'
          : 'border-b border-[#242c3c]/40 bg-[#0b0d10]/65 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#242c3c] bg-[#141820] text-[#22d3ee] transition-all duration-300 group-hover:border-[#7c5cff]/70 group-hover:shadow-[0_0_18px_rgba(124,92,255,0.35)]">
            <Box className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
          </span>
          <span className="font-display tracking-tight">
            Woncs<span className="text-[#7c5cff]">.</span>
            <span className="bg-gradient-to-r from-[#7c5cff] to-[#22d3ee] bg-clip-text text-transparent">
              3D
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Ana menü">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-[#141820] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action + Mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-lg border border-[#242c3c] bg-[#141820] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all duration-200 hover:border-[#22d3ee]/60 hover:text-white hover:shadow-[0_0_16px_rgba(34,211,238,0.18)] sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-[#22d3ee]" />
            İletişime Geç
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#242c3c] bg-[#141820] text-slate-300 transition-colors hover:border-[#7c5cff]/60 hover:text-white md:hidden"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#242c3c] bg-[#0b0d10]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobil menü">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-[#141820] hover:text-[#22d3ee]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
