import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import logoImage from '@/assets/AUVYON_Studio_Logo_Transparent.png';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Why AUVYON', href: '#why-auvyon' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.06] bg-obsidian/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-[68px] lg:px-12">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNav('#top');
            }}
            className="group flex h-14 w-32 select-none items-center justify-center p-1 sm:h-16 sm:w-36"
            aria-label="AUVYON Studio home"
          >
            <img
              src={logoImage}
              alt="AUVYON Studio"
              className="h-auto max-h-full max-w-full object-contain transition-opacity duration-300 group-hover:opacity-90"
            />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className="group relative font-mono text-[11px] uppercase tracking-[0.16em] text-steel-300 transition-colors hover:text-silver"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-silver/70 transition-all duration-300 group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:block">
            <button
              onClick={() => handleNav('#contact')}
              className="group inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-obsidian transition-all duration-300 hover:shadow-[0_0_24px_-6px_rgba(229,231,235,0.45)]"
              style={{ background: '#e5e7eb' }}
            >
              Start a Project
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="flex h-10 w-10 items-center justify-center text-silver lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-obsidian/95 backdrop-blur-xl transition-opacity duration-500 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="relative flex h-full flex-col justify-center px-8">
          <ul className="space-y-2">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                style={{
                  transitionDelay: open ? `${120 + i * 60}ms` : '0ms',
                }}
                className={`transform transition-all duration-500 ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <button
                  onClick={() => handleNav(link.href)}
                  className="flex w-full items-baseline gap-4 py-3 text-left"
                >
                  <span className="font-mono text-[11px] text-steel-500">
                    0{i + 1}
                  </span>
                  <span className="font-display text-2xl font-semibold tracking-tight text-silver">
                    {link.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div
            style={{ transitionDelay: open ? '460ms' : '0ms' }}
            className={`mt-10 transform transition-all duration-500 ${
              open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <button
              onClick={() => handleNav('#contact')}
              className="w-full px-6 py-4 text-center font-mono text-[12px] uppercase tracking-[0.18em] text-obsidian"
              style={{ background: '#e5e7eb' }}
            >
              Start a Project →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
