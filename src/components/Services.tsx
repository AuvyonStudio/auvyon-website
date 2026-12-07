import { useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

interface Service {
  num: string;
  title: string;
  desc: string;
  glyph: 'layers' | 'code' | 'circuit' | 'compass';
  headline: string;
  intro: string;
  deliverables: string[];
  value: string;
}

const SERVICES: Service[] = [
  {
    num: '01',
    title: 'Website Design',
    desc: 'Strategic, modern website experiences designed to build trust, communicate your brand, and convert visitors into customers.',
    glyph: 'layers',
    headline: 'Digital experiences designed to make your brand stand out.',
    intro:
      'We create custom website designs that communicate your brand\u2019s identity, build trust, and turn visitors into potential customers.',
    deliverables: [
      'Custom website layouts and visual direction',
      'User interface (UI) and user experience (UX) design',
      'Responsive design for desktop, tablet, and mobile',
      'Brand-focused typography, colors, and visual consistency',
      'Conversion-focused layouts and calls to action',
    ],
    value:
      'A professional digital presence that makes your business look credible, communicates your value clearly, and creates a memorable first impression.',
  },
  {
    num: '02',
    title: 'Website Development',
    desc: 'Responsive, high-performance websites built with modern technologies and attention to detail.',
    glyph: 'code',
    headline: 'Built for performance. Designed for every screen.',
    intro:
      'We transform creative designs into functional, responsive websites built for speed, usability, reliability, and modern business needs.',
    deliverables: [
      'Responsive website development',
      'Modern interactive experiences',
      'Contact forms and business integrations',
      'Performance and usability optimization',
      'Basic search engine optimization setup',
      'Cross-device compatibility and testing',
    ],
    value:
      'A website that works smoothly across devices, helps customers interact with your business, and provides a reliable foundation for your digital presence.',
  },
  {
    num: '03',
    title: 'AI & Automation',
    desc: 'Intelligent digital workflows and automation solutions that help businesses reduce repetitive work and operate more efficiently.',
    glyph: 'circuit',
    headline: 'Smarter workflows. Less repetitive work.',
    intro:
      'We help businesses explore practical AI-powered tools and automation workflows that simplify repetitive tasks, improve efficiency, and save valuable time.',
    deliverables: [
      'Business workflow automation',
      'AI-powered business solutions',
      'Automated inquiry and lead workflows',
      'Task and process automation',
      'Custom automation planning',
      'Integration opportunities between business tools',
    ],
    value:
      'Reduce repetitive manual work, improve operational efficiency, and create more time to focus on growing your business.',
  },
  {
    num: '04',
    title: 'Digital Experience & Strategy',
    desc: 'Brand-focused digital experiences combining user experience, visual direction, strategy, and functionality.',
    glyph: 'compass',
    headline: 'The right digital direction for your business.',
    intro:
      'We combine strategic thinking, brand direction, user experience, and digital design to help businesses build a stronger and more meaningful online presence.',
    deliverables: [
      'Digital presence planning',
      'Website structure and content direction',
      'Brand-focused visual strategy',
      'User journey planning',
      'Customer experience improvements',
      'Strategic recommendations for digital growth',
    ],
    value:
      'A clearer digital direction, a stronger brand presence, and a website experience aligned with your business goals.',
  },
];

function Glyph({ type }: { type: Service['glyph'] }) {
  const common = 'stroke-current text-steel-400';
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className={common} strokeWidth="1">
      {type === 'layers' && (
        <>
          <path d="M18 6 L30 12 L18 18 L6 12 Z" />
          <path d="M6 18 L18 24 L30 18" opacity="0.6" />
          <path d="M6 24 L18 30 L30 24" opacity="0.35" />
        </>
      )}
      {type === 'code' && (
        <>
          <path d="M13 13 L7 18 L13 23" />
          <path d="M23 13 L29 18 L23 23" />
          <line x1="21" y1="10" x2="15" y2="26" />
        </>
      )}
      {type === 'circuit' && (
        <>
          <rect x="14" y="14" width="8" height="8" />
          <path d="M18 14 V8 M18 28 V22 M14 18 H8 M28 18 H22" />
          <circle cx="18" cy="8" r="1.4" />
          <circle cx="18" cy="28" r="1.4" />
          <circle cx="8" cy="18" r="1.4" />
          <circle cx="28" cy="18" r="1.4" />
        </>
      )}
      {type === 'compass' && (
        <>
          <circle cx="18" cy="18" r="12" />
          <path d="M18 10 L21 18 L18 26 L15 18 Z" />
          <circle cx="18" cy="18" r="1.2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export default function Services() {
  const [activeService, setActiveService] = useState<number | null>(null);

  const closeModal = useCallback(() => setActiveService(null), []);

  const handleCta = () => {
    closeModal();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative border-t border-white/[0.05] bg-graphite-900 py-16 sm:py-32 lg:py-40">
      <div className="absolute inset-0 grid-lines opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-steel-500/50" />
              <span className="font-mono text-[11px] uppercase tracking-ultra text-steel-400">
                What We Do
              </span>
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold leading-[1.08] tracking-tighter text-silver sm:text-4xl md:text-5xl">
              Digital Solutions Built for Business Growth.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-2">
            <p className="text-base leading-relaxed text-steel-300 sm:text-lg">
              We combine thoughtful design, modern technology, and strategic
              thinking to create digital experiences that help businesses move
              forward.
            </p>
          </div>
        </div>

        {/* Service grid */}
        <div className="mt-12 grid grid-cols-1 border-l border-t border-white/[0.06] sm:mt-16 sm:grid-cols-2 lg:mt-20">
          {SERVICES.map((s, i) => (
            <ServiceBlock key={s.num} service={s} index={i} onLearnMore={() => setActiveService(i)} />
          ))}
        </div>
      </div>

      {/* Service detail modal */}
      {activeService !== null && (
        <ServiceModal
          service={SERVICES[activeService]}
          onClose={closeModal}
          onCta={handleCta}
        />
      )}
    </section>
  );
}

function ServiceBlock({ service, index, onLearnMore }: { service: Service; index: number; onLearnMore: () => void }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${(index % 2) * 0.08}s` }}
      className={`reveal ${visible ? 'is-visible' : ''} group relative border-b border-r border-white/[0.06] p-6 transition-colors duration-500 hover:bg-white/[0.015] sm:p-10 lg:p-12`}
    >
      {/* Hover accent line */}
      <span className="absolute left-0 top-0 h-0 w-px bg-silver/60 transition-all duration-500 group-hover:h-full" />

      <div className="flex items-start justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-500">
          {service.num}
        </span>
        <div className="opacity-70 transition-all duration-500 group-hover:opacity-100 group-hover:-translate-y-0.5">
          <Glyph type={service.glyph} />
        </div>
      </div>

      <h3 className="mt-8 font-display text-xl font-semibold tracking-tight text-silver sm:mt-12 sm:text-2xl">
        {service.title}
      </h3>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-steel-300 sm:text-[15px]">
        {service.desc}
      </p>

      <button
        type="button"
        onClick={onLearnMore}
        className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500 transition-colors duration-500 group-hover:text-steel-300 sm:mt-8"
        aria-label={`Learn more about ${service.title}`}
      >
        <span className="h-px w-6 bg-steel-600 transition-all duration-500 group-hover:w-10 group-hover:bg-steel-400" />
        Learn More
      </button>
    </div>
  );
}

function ServiceModal({ service, onClose, onCta }: { service: Service; onClose: () => void; onCta: () => void }) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8 sm:px-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 animate-fade-in bg-obsidian/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal panel */}
      <div
        className="relative max-h-[88vh] w-full max-w-2xl animate-fade-up overflow-y-auto border border-white/[0.08] bg-graphite-900/95 p-6 sm:p-10 lg:p-12"
        style={{ animationDuration: '0.4s' }}
      >
        {/* Metallic base */}
        <div className="pointer-events-none absolute inset-0 metallic-sheen opacity-15" />

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 touch-manipulation items-center justify-center border border-white/[0.08] text-steel-400 transition-colors duration-300 hover:border-white/20 hover:text-silver"
        >
          <X size={16} strokeWidth={1.5} />
        </button>

        <div className="relative">
          {/* Service number + name */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-500">
              {service.num}
            </span>
            <span className="h-px w-8 bg-steel-600" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-400">
              {service.title}
            </span>
          </div>

          {/* Headline */}
          <h3
            id="service-modal-title"
            className="mt-6 font-display text-2xl font-bold leading-[1.1] tracking-tight text-silver sm:text-3xl"
          >
            {service.headline}
          </h3>

          {/* Intro */}
          <p className="mt-5 text-sm leading-relaxed text-steel-300 sm:text-base">
            {service.intro}
          </p>

          {/* What we deliver */}
          <div className="mt-8">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">
              What We Deliver
            </h4>
            <ul className="mt-4 space-y-3">
              {service.deliverables.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-steel-300">
                  <span className="mt-[7px] h-px w-3 shrink-0 bg-steel-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* The value */}
          <div className="mt-8 border-t border-white/[0.06] pt-6">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">
              The Value
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-steel-300 sm:text-base">
              {service.value}
            </p>
          </div>

          {/* CTA */}
          <div className="mt-10">
            <button
              type="button"
              onClick={onCta}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-obsidian transition-all duration-300 hover:shadow-[0_0_30px_-6px_rgba(229,231,235,0.45)]"
              style={{ background: '#e5e7eb' }}
            >
              Discuss Your Project
              <ArrowUpRight size={14} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
