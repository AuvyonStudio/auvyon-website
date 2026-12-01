import { ArrowUpRight, ArrowDown } from 'lucide-react';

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

        {/* Right: abstract architectural artwork */}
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
    <div
      className="group relative aspect-square w-full max-w-[420px] animate-fade-in opacity-0 sm:max-w-[480px] lg:ml-auto lg:max-w-[560px]"
      style={{ animationDelay: '0.3s' }}
    >
      {/* Outer frame with metallic base */}
      <div className="absolute inset-0 border border-white/[0.08] bg-gradient-to-br from-graphite-700/60 via-graphite-800/70 to-obsidian/90" />
      <div className="absolute inset-0 metallic-sheen opacity-30" />
      <div className="absolute inset-0 grid-lines opacity-30" />

      {/* Vignette to deepen corners and focus the centerpiece */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 35%, rgba(10,10,12,0.55) 100%)' }}
      />

      {/* Layered dimensional sculpture */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 400 400"
          className="h-[94%] w-[94%]"
          fill="none"
          style={{ filter: 'drop-shadow(0 18px 40px rgba(0,0,0,0.65))' }}
        >
          <defs>
            {/* Brushed metal — top faces (lit) */}
            <linearGradient id="metal-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c2c7d0" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#9aa0ac" stopOpacity="0.9" />
              <stop offset="65%" stopColor="#7a808c" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#5a606c" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="metal-mid" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7a808c" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#5a606c" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#3a3f4a" stopOpacity="0.82" />
            </linearGradient>
            {/* Left faces — cooler, darker */}
            <linearGradient id="metal-left" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3a3f4a" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#181a1f" stopOpacity="0.98" />
            </linearGradient>
            {/* Right faces — darkest */}
            <linearGradient id="metal-right" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#262a32" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0d0e11" stopOpacity="0.98" />
            </linearGradient>
            {/* Bright silver edge highlight */}
            <linearGradient id="edge-silver" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#e5e7eb" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#c2c7d0" stopOpacity="0.5" />
            </linearGradient>
            {/* Soft reflection panel */}
            <linearGradient id="reflect" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e5e7eb" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#e5e7eb" stopOpacity="0.03" />
            </linearGradient>
            {/* Base platform */}
            <linearGradient id="base-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e2128" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0a0a0c" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* === BASE PLATFORM === */}
          <g style={{ transformOrigin: '200px 330px' }}>
            <path d="M200 300 L350 330 L200 360 L50 330 Z" fill="url(#base-grad)" stroke="rgba(229,231,235,0.1)" strokeWidth="0.6" />
            <line x1="200" y1="300" x2="200" y2="360" stroke="rgba(229,231,235,0.06)" strokeWidth="0.3" />
            <line x1="50" y1="330" x2="350" y2="330" stroke="rgba(229,231,235,0.06)" strokeWidth="0.3" />
            {/* Platform edge ticks */}
            <line x1="125" y1="315" x2="125" y2="322" stroke="rgba(229,231,235,0.08)" strokeWidth="0.3" />
            <line x1="275" y1="315" x2="275" y2="322" stroke="rgba(229,231,235,0.08)" strokeWidth="0.3" />
          </g>

          {/* === DIMENSIONAL FRAME — outer ring (slow drift) === */}
          <g className="animate-float-slow" style={{ transformOrigin: '200px 200px' }} opacity="0.55">
            <path d="M200 70 L330 135 L330 265 L200 330 L70 265 L70 135 Z" fill="none" stroke="rgba(229,231,235,0.12)" strokeWidth="0.5" />
            {/* Frame corner accents */}
            <circle cx="200" cy="70" r="2" fill="rgba(229,231,235,0.3)" />
            <circle cx="330" cy="135" r="1.5" fill="rgba(229,231,235,0.2)" />
            <circle cx="330" cy="265" r="1.5" fill="rgba(229,231,235,0.2)" />
            <circle cx="200" cy="330" r="2" fill="rgba(229,231,235,0.3)" />
            <circle cx="70" cy="265" r="1.5" fill="rgba(229,231,235,0.2)" />
            <circle cx="70" cy="135" r="1.5" fill="rgba(229,231,235,0.2)" />
          </g>

          {/* === PRIMARY TOWER — tall centerpiece === */}
          <g className="animate-float" style={{ transformOrigin: '150px 180px' }}>
            {/* Left face */}
            <path d="M110 130 L150 150 L150 280 L110 260 Z" fill="url(#metal-left)" stroke="rgba(229,231,235,0.18)" strokeWidth="0.7" />
            {/* Right face */}
            <path d="M150 150 L190 130 L190 260 L150 280 Z" fill="url(#metal-right)" stroke="rgba(229,231,235,0.14)" strokeWidth="0.7" />
            {/* Top face — bright brushed metal */}
            <path d="M110 130 L150 110 L190 130 L150 150 Z" fill="url(#metal-top)" stroke="rgba(229,231,235,0.35)" strokeWidth="0.6" />
            {/* Top-face grid detail */}
            <line x1="130" y1="140" x2="150" y2="130" stroke="rgba(10,10,12,0.25)" strokeWidth="0.4" />
            <line x1="170" y1="140" x2="150" y2="130" stroke="rgba(10,10,12,0.2)" strokeWidth="0.4" />
            <line x1="150" y1="150" x2="150" y2="130" stroke="rgba(10,10,12,0.18)" strokeWidth="0.3" />
            {/* Center vertical edge highlight */}
            <line x1="150" y1="150" x2="150" y2="280" stroke="url(#edge-silver)" strokeWidth="0.6" />
            {/* Reflection panel on right face */}
            <path d="M150 160 L175 147.5 L175 210 L150 222.5 Z" fill="url(#reflect)" />
            {/* Horizontal floor lines on left face */}
            <line x1="110" y1="170" x2="150" y2="190" stroke="rgba(229,231,235,0.06)" strokeWidth="0.3" />
            <line x1="110" y1="210" x2="150" y2="230" stroke="rgba(229,231,235,0.06)" strokeWidth="0.3" />
            <line x1="110" y1="240" x2="150" y2="260" stroke="rgba(229,231,235,0.05)" strokeWidth="0.3" />
          </g>

          {/* === SECONDARY BLOCK — mid-tone, offset === */}
          <g className="animate-drift" style={{ transformOrigin: '255px 215px' }}>
            <path d="M215 175 L255 195 L255 275 L215 255 Z" fill="url(#metal-left)" stroke="rgba(229,231,235,0.14)" strokeWidth="0.6" opacity="0.95" />
            <path d="M255 195 L295 175 L295 255 L255 275 Z" fill="url(#metal-right)" stroke="rgba(229,231,235,0.12)" strokeWidth="0.6" opacity="0.95" />
            <path d="M215 175 L255 155 L295 175 L255 195 Z" fill="url(#metal-mid)" stroke="rgba(229,231,235,0.28)" strokeWidth="0.6" />
            {/* Edge highlight */}
            <line x1="255" y1="195" x2="255" y2="275" stroke="rgba(229,231,235,0.2)" strokeWidth="0.4" />
            {/* Top grid */}
            <line x1="235" y1="185" x2="255" y2="175" stroke="rgba(10,10,12,0.18)" strokeWidth="0.3" />
            <line x1="275" y1="185" x2="255" y2="175" stroke="rgba(10,10,12,0.15)" strokeWidth="0.3" />
          </g>

          {/* === CANTILEVER — floating slab above primary tower === */}
          <g className="animate-float" style={{ transformOrigin: '170px 95px' }}>
            <path d="M130 95 L170 115 L170 135 L130 115 Z" fill="url(#metal-left)" stroke="rgba(229,231,235,0.16)" strokeWidth="0.5" opacity="0.9" />
            <path d="M170 115 L210 95 L210 115 L170 135 Z" fill="url(#metal-right)" stroke="rgba(229,231,235,0.13)" strokeWidth="0.5" opacity="0.9" />
            <path d="M130 95 L170 75 L210 95 L170 115 Z" fill="url(#metal-top)" stroke="rgba(229,231,235,0.3)" strokeWidth="0.5" />
            {/* Thin support strut to tower top */}
            <line x1="150" y1="110" x2="150" y2="130" stroke="rgba(229,231,235,0.12)" strokeWidth="0.4" />
          </g>

          {/* === THIN VERTICAL SLAB — accent === */}
          <g className="animate-float-slow" style={{ transformOrigin: '95px 255px' }}>
            <path d="M80 215 L95 222.5 L95 295 L80 287.5 Z" fill="url(#metal-left)" stroke="rgba(229,231,235,0.12)" strokeWidth="0.4" opacity="0.85" />
            <path d="M95 222.5 L110 215 L110 287.5 L95 295 Z" fill="url(#metal-right)" stroke="rgba(229,231,235,0.1)" strokeWidth="0.4" opacity="0.85" />
            <path d="M80 215 L95 207.5 L110 215 L95 222.5 Z" fill="url(#metal-mid)" stroke="rgba(229,231,235,0.22)" strokeWidth="0.4" />
          </g>

          {/* === SIGNATURE SHEEN PANEL — shimmering accent === */}
          <g className="animate-shimmer">
            <path d="M150 175 L185 157.5 L185 200 L150 217.5 Z" fill="url(#reflect)" stroke="rgba(229,231,235,0.3)" strokeWidth="0.4" />
            <line x1="150" y1="175" x2="185" y2="157.5" stroke="url(#edge-silver)" strokeWidth="0.5" />
          </g>

          {/* === CONNECTING LINES to base === */}
          <line x1="150" y1="280" x2="200" y2="300" stroke="rgba(229,231,235,0.08)" strokeWidth="0.4" />
          <line x1="255" y1="275" x2="200" y2="360" stroke="rgba(229,231,235,0.06)" strokeWidth="0.3" />
          <line x1="95" y1="295" x2="50" y2="330" stroke="rgba(229,231,235,0.05)" strokeWidth="0.3" />
          <line x1="170" y1="135" x2="150" y2="110" stroke="rgba(229,231,235,0.1)" strokeWidth="0.3" />

          {/* === FLOATING INTERFACE MARKERS === */}
          <g className="animate-float-slow" style={{ transformOrigin: '200px 90px' }}>
            <circle cx="200" cy="90" r="2.5" fill="rgba(229,231,235,0.6)" />
            <circle cx="200" cy="90" r="6" fill="none" stroke="rgba(229,231,235,0.15)" strokeWidth="0.4" />
            <circle cx="200" cy="90" r="11" fill="none" stroke="rgba(229,231,235,0.07)" strokeWidth="0.3" />
          </g>
          <circle cx="320" cy="165" r="1.8" fill="rgba(229,231,235,0.4)" />
          <circle cx="75" cy="170" r="1.5" fill="rgba(229,231,235,0.35)" />
          <circle cx="305" cy="240" r="1.2" fill="rgba(229,231,235,0.3)" />

          {/* === HORIZON LINE — grounding === */}
          <line x1="40" y1="330" x2="360" y2="330" stroke="rgba(229,231,235,0.08)" strokeWidth="0.3" />
        </svg>
      </div>

      {/* Light reflection sweep */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-700 group-hover:opacity-60"
        style={{
          background:
            'linear-gradient(115deg, transparent 42%, rgba(229,231,235,0.09) 50%, transparent 58%)',
        }}
      />

      {/* Corner registration marks */}
      <CornerMark className="left-2 top-2" />
      <CornerMark className="right-2 top-2 rotate-90" />
      <CornerMark className="bottom-2 right-2 rotate-180" />
      <CornerMark className="bottom-2 left-2 -rotate-90" />

      {/* Mono labels */}
      <div className="absolute left-3 top-3 font-mono text-[8px] uppercase tracking-[0.25em] text-steel-600">
        FIG.01
      </div>
      <div className="absolute -bottom-7 right-0 font-mono text-[9px] uppercase tracking-[0.3em] text-steel-500">
        DIGITAL ARCHITECTURE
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
