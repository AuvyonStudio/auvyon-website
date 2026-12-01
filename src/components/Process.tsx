import { useReveal } from '@/hooks/useReveal';

interface Step {
  num: string;
  title: string;
  desc: string;
}

const STEPS: Step[] = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We understand your business, goals, audience, and vision.',
  },
  {
    num: '02',
    title: 'Strategy & Design',
    desc: 'We define the direction, structure, and visual experience.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'We transform the approved design into a responsive digital experience.',
  },
  {
    num: '04',
    title: 'Launch & Evolve',
    desc: 'We launch, refine, and help your digital presence continue to grow.',
  },
];

export default function Process() {
  return (
    <section id="process" className="relative border-t border-white/[0.05] bg-obsidian py-16 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-steel-500/50" />
            <span className="font-mono text-[11px] uppercase tracking-ultra text-steel-400">
              The Process
            </span>
          </div>
          <h2 className="mt-6 font-display text-3xl font-bold leading-[1.08] tracking-tighter text-silver sm:text-4xl md:text-5xl">
            From Idea to Digital Experience.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border-l border-t border-white/[0.06] sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <StepBlock key={s.num} step={s} index={i} isLast={i === STEPS.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepBlock({ step, index, isLast }: { step: Step; index: number; isLast: boolean }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 0.08}s` }}
      className={`reveal ${visible ? 'is-visible' : ''} group relative border-b border-r border-white/[0.06] p-6 transition-colors duration-500 hover:bg-white/[0.015] sm:p-10`}
    >
      {/* Connecting arrow (desktop) */}
      {!isLast && (
        <span className="absolute right-0 top-12 hidden h-px w-8 translate-x-full bg-white/[0.08] lg:block" />
      )}
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-500">
        Step {step.num}
      </div>
      <div className="mt-4 font-display text-5xl font-bold leading-none tracking-tighter text-steel-600 transition-colors duration-500 group-hover:text-silver sm:mt-6">
        {step.num}
      </div>
      <h3 className="mt-6 font-display text-lg font-semibold tracking-tight text-silver sm:mt-8 sm:text-xl">
        {step.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-steel-300">
        {step.desc}
      </p>
    </div>
  );
}
