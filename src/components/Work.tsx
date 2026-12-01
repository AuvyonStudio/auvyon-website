import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import WebsitePreview from '@/components/WebsitePreview';

interface Project {
  num: string;
  name: string;
  industry: string;
  desc: string;
  variant: 'noir' | 'forma' | 'ember';
  url: string;
}

const PROJECTS: Project[] = [
  {
    num: '01',
    name: 'Noir Atelier',
    industry: 'Luxury Fashion / Premium E-Commerce',
    desc: 'A luxury fashion brand digital experience featuring editorial typography, sophisticated imagery, dark minimalism, and a premium product presentation.',
    variant: 'noir',
    url: 'noir-atelier.com',
  },
  {
    num: '02',
    name: 'Forma Architecture',
    industry: 'Architecture / Interior Design',
    desc: 'A minimal architectural portfolio website with strong composition, elegant typography, large imagery, and a refined editorial layout.',
    variant: 'forma',
    url: 'forma.studio',
  },
  {
    num: '03',
    name: 'Ember & Oak',
    industry: 'Restaurant / Hospitality',
    desc: 'A premium restaurant website with atmospheric imagery, elegant storytelling, menu presentation, and reservation-focused design.',
    variant: 'ember',
    url: 'emberandoak.com',
  },
];

export default function Work() {
  return (
    <section id="work" className="relative border-t border-white/[0.05] bg-obsidian py-16 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-steel-500/50" />
              <span className="font-mono text-[11px] uppercase tracking-ultra text-steel-400">
                Selected Work
              </span>
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold leading-[1.08] tracking-tighter text-silver sm:text-4xl md:text-5xl">
              Digital Experiences. Built With Intent.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-steel-400 sm:text-base">
            A selection of creative directions and digital experiences designed
            to demonstrate what's possible.
          </p>
        </div>

        <div className="mt-12 space-y-5 sm:mt-16 sm:space-y-6 lg:mt-24 lg:space-y-8">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.num} project={p} index={i} />
          ))}
        </div>

        <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.22em] text-steel-600">
          * All projects are fictional studio concepts created by AUVYON Studio for demonstration.
        </p>
      </div>
    </section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const flip = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group grid grid-cols-1 items-stretch gap-0 border border-white/[0.06] bg-graphite-900/40 transition-all duration-500 hover:border-white/[0.16] hover:bg-graphite-900/60 lg:grid-cols-12 lg:gap-0`}
    >
      {/* Visual — website preview mockup */}
      <div className={`relative overflow-hidden lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <div className="relative aspect-[16/10] bg-gradient-to-br from-graphite-800 to-obsidian">
          <div className="absolute inset-0 grid-lines opacity-30" />
          {/* Browser-window mockup */}
          <div className="absolute inset-[6%] sm:inset-[8%] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <div className="relative h-full w-full overflow-hidden border border-white/[0.08] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
              <WebsitePreview variant={project.variant} />
            </div>
          </div>
          {/* Subtle vignette */}
          <div className="pointer-events-none absolute inset-0" style={{background:'radial-gradient(ellipse at center, transparent 55%, rgba(10,10,12,0.5) 100%)'}} />
          {/* Project number watermark */}
          <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.3em] text-steel-400">
            {project.num} / Studio Concept
          </span>
        </div>
      </div>

      {/* Content */}
      <div className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-12 ${flip ? 'lg:order-1' : ''}`}>
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-steel-300 border border-white/10">
              Studio Concept
            </span>
          </div>
          <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-silver sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-steel-500">
            {project.industry}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-steel-300 sm:text-[15px]">
            {project.desc}
          </p>
        </div>

        <button
          className="mt-8 inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-steel-300 transition-colors hover:text-silver"
        >
          <span className="relative">
            Explore Concept
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-silver/60 transition-transform duration-300 group-hover:scale-x-100" />
          </span>
          <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  );
}
