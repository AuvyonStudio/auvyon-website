import { ArrowUpRight, ArrowDown } from 'lucide-react';
import heroArtwork from '@/assets/AUVYON_Hero_Final.png';

export default function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-obsidian pt-16 lg:pt-[68px]">
      {/* Ambient backdrop */}
      <div className="absolute inset-0 grid-lines opacity-[0.5]" />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-graphite-900/60 to-obsidian" />
      <div
        className="pointer-events-none absolute -left-[20%] top-1/4 h-[60vh] w-[60vh] rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #262a32, transparent 70%)' }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 pb-16 pt-10 sm:gap-12 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-32 lg:pt-24">
        {/* Left: copy */}
        <div className="lg:col-span-7 xl:col-span-6">
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-steel-500/60" />
              <span className="font-mono text-[11px] uppercase tracking-ultra text-steel-400">
                Digital Design Studio
              </span>
            </div>
          </div>

          <h1
            className="mt-7 animate-fade-up font-display text-[2.1rem] font-bold leading-[1.04] tracking-tightest text-silver opacity-0 sm:text-5xl lg:text-[3.7rem] xl:text-[4rem]"
            style={{ animationDelay: '0.2s' }}
          >
            We Build Digital Experiences That{' '}
            <span className="text-sheen">Move Businesses Forward.</span>
          </h1>

          <p
            className="mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-steel-300 opacity-0 sm:text-lg"
            style={{ animationDelay: '0.34s' }}
          >
            We design and build premium websites that transform how businesses
            present themselves, connect with customers, and grow.
          </p>

          <div
            className="mt-8 flex animate-fade-up flex-col gap-3 opacity-0 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
            style={{ animationDelay: '0.48s' }}
          >
            <button
              onClick={() => scrollTo('#contact')}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-obsidian transition-all duration-300 hover:shadow-[0_0_30px_-6px_rgba(229,231,235,0.45)]"
              style={{ background: '#e5e7eb' }}
            >
              Start a Project
              <ArrowUpRight size={14} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              onClick={() => scrollTo('#work')}
              className="group inline-flex items-center justify-center gap-2 border border-white/15 bg-white/[0.02] px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-silver backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/[0.05]"
            >
              Explore Our Work
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </button>
          </div>
        </div>

        {/* Right: supplied Hero artwork */}
        <div className="relative flex justify-center lg:col-span-5 lg:justify-end xl:col-span-6">
          <HeroArtwork />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-steel-500">Scroll</span>
        <ArrowDown size={12} className="animate-bounce text-steel-500" strokeWidth={1.5} />
      </div>
    </section>
  );
}

function HeroArtwork() {
  return (
    <div className="relative aspect-video w-full max-w-[420px] sm:max-w-[480px] lg:ml-auto lg:max-w-[560px]">
      <div className="absolute inset-0 border border-white/[0.08] bg-obsidian" />
      <img
        src={heroArtwork}
        alt="AUVYON emblem above a mountain ridge"
        className="absolute inset-0 h-full w-full object-contain"
        loading="eager"
        decoding="async"
      />

      <CornerMark className="left-2 top-2" />
      <CornerMark className="right-2 top-2 rotate-90" />
      <CornerMark className="bottom-2 right-2 rotate-180" />
      <CornerMark className="bottom-2 left-2 -rotate-90" />

      <div className="absolute -bottom-7 right-0 font-mono text-[9px] uppercase tracking-[0.3em] text-steel-500">
        BUILDING WHAT'S NEXT
      </div>
    </div>
  );
}

function CornerMark({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute ${className}`}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M0 0 H6 M0 0 V6" stroke="rgba(229,231,235,0.4)" strokeWidth="0.8" />
      </svg>
    </div>
  );
}
