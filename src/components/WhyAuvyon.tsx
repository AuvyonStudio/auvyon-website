import { useReveal } from '@/hooks/useReveal';

interface Diff {
  num: string;
  title: string;
  desc: string;
}

const DIFFS: Diff[] = [
  {
    num: '01',
    title: 'Strategic Thinking',
    desc: 'Every website begins with understanding the business, audience, and objectives.',
  },
  {
    num: '02',
    title: 'Design That Stands Apart',
    desc: 'We create distinctive digital experiences rather than relying on generic templates.',
  },
  {
    num: '03',
    title: 'Built for Performance',
    desc: 'Modern, responsive, thoughtfully developed experiences designed for usability and performance.',
  },
  {
    num: '04',
    title: 'Ready for the Future',
    desc: 'We embrace emerging technologies, AI, and automation to create smarter digital experiences.',
  },
];

export default function WhyAuvyon() {
  return (
    <section id="why-auvyon" className="relative border-t border-white/[0.05] bg-graphite-900 py-16 sm:py-32 lg:py-40">
      <div className="absolute inset-0 grid-lines opacity-30" />
      {/* Architectural accent column */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/3 lg:block">
        <div className="absolute right-[15%] top-1/4 h-1/2 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        <div className="absolute right-[30%] top-1/3 h-24 w-24 border border-white/[0.06]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-steel-500/50" />
            <span className="font-mono text-[11px] uppercase tracking-ultra text-steel-400">
              Why AUVYON
            </span>
          </div>
          <h2 className="mt-6 font-display text-3xl font-bold leading-[1.05] tracking-tighter text-silver sm:text-4xl md:text-5xl">
            Design With Purpose.
            <br />
            <span className="text-sheen">Built for What's Next.</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px border border-white/[0.06] bg-white/[0.04] sm:mt-16 sm:grid-cols-2 lg:mt-20">
          {DIFFS.map((d, i) => (
            <DiffBlock key={d.num} diff={d} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DiffBlock({ diff, index }: { diff: Diff; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${(index % 2) * 0.08}s` }}
      className={`reveal ${visible ? 'is-visible' : ''} group relative bg-obsidian p-6 transition-colors duration-500 hover:bg-graphite-800 sm:p-10 lg:p-12`}
    >
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-2xl font-medium text-steel-600 transition-colors duration-500 group-hover:text-steel-400">
          {diff.num}
        </span>
        <span className="h-px flex-1 bg-white/[0.06]" />
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-silver sm:mt-8 sm:text-2xl">
        {diff.title}
      </h3>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-steel-300 sm:text-[15px]">
        {diff.desc}
      </p>
    </div>
  );
}
