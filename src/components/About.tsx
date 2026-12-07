import { useReveal } from '@/hooks/useReveal';
import aboutArtwork from '@/assets/AUVYON_About_Final.png';

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative border-t border-white/[0.05] bg-graphite-900 py-16 sm:py-32 lg:py-40">
      <div className="absolute inset-0 grid-lines opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading + emblem sculpture */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-steel-500/50" />
              <span className="font-mono text-[11px] uppercase tracking-ultra text-steel-400">
                About AUVYON
              </span>
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold leading-[1.06] tracking-tighter text-silver sm:text-4xl md:text-5xl">
              A Studio Built Around What's Possible.
            </h2>

            {/* THE VISION — 3D emblem sculpture, no photo */}
            <div className="mt-10 flex justify-center lg:mt-12 lg:justify-start">
              <div
                className="relative h-72 w-full max-w-[340px] overflow-hidden border border-white/[0.06] bg-gradient-to-br from-graphite-800 to-obsidian sm:h-80 sm:max-w-[360px] lg:h-60 lg:max-w-[400px]"
              >
                <img
                  src={aboutArtwork}
                  alt="AUVYON Studio interior with the AUVYON emblem"
                  className="absolute inset-5 h-[calc(100%-40px)] w-[calc(100%-40px)] object-contain"
                  loading="lazy"
                  decoding="async"
                />

                {/* THE VISION label */}
                <div className="absolute right-3 top-1 text-right">
                  <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-steel-300">
                    THE VISION
                  </div>
                </div>
                <div className="absolute bottom-1 left-3 font-mono text-[9px] uppercase tracking-[0.3em] text-steel-400">
                  Founder-Led / Independent
                </div>
              </div>
            </div>
          </div>

          {/* Right: body copy */}
          <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} lg:col-span-7 lg:pt-2`}>
            <div className="space-y-5 text-base leading-relaxed text-steel-200 sm:space-y-6 sm:text-lg">
              <p>
                AUVYON Studio is an independent digital design studio focused on
                building thoughtful, modern, and impactful digital experiences.
              </p>
              <p>
                We believe a website should be more than a digital presence. It
                should communicate a business's identity, create trust, and open
                new opportunities.
              </p>
              <p>
                By combining design, technology, and forward-thinking solutions,
                we help businesses build digital experiences ready for what's
                next.
              </p>
            </div>

            {/* Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-px border border-white/[0.06] bg-white/[0.04] sm:mt-12 sm:grid-cols-3">
              {[
                { k: 'Approach', v: 'Founder-Led' },
                { k: 'Focus', v: 'Design + Technology' },
                { k: 'Mindset', v: 'Future-Ready' },
              ].map((p) => (
                <div key={p.k} className="bg-obsidian p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">
                    {p.k}
                  </div>
                  <div className="mt-2 font-display text-sm font-semibold text-silver">
                    {p.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
