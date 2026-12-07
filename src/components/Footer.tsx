const FOOTER_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.06] bg-graphite-900">
      <div className="absolute inset-0 grid-lines opacity-20" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top */}
        <div className="grid gap-8 border-b border-white/[0.06] py-12 sm:gap-12 sm:py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl font-bold tracking-[0.22em] text-silver">
                AUVYON
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.45em] text-steel-500">
                Studio
              </span>
            </div>
            <p className="mt-6 font-display text-lg font-medium tracking-tight text-steel-300 sm:text-xl">
              Designing What's Next.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-steel-500">
              An independent digital design studio building premium websites and
              intelligent digital experiences.
            </p>
          </div>

          <div className="lg:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">
              Navigation
            </div>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => handleNav(l.href)}
                    className="group inline-flex items-center gap-2 text-sm text-steel-300 transition-colors hover:text-silver"
                  >
                    <span className="h-px w-0 bg-steel-500 transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">
              Contact
            </div>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    handleNav('#contact');
                  }}
                  className="text-sm text-steel-300 transition-colors hover:text-silver"
                >
                  hello@auvyon.com
                </a>
              </li>
              <li>
                <a href="https://auvyon.com" className="text-sm text-steel-300 transition-colors hover:text-silver">
                  auvyon.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-start justify-between gap-4 py-6 sm:py-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel-600">
            © {year} AUVYON Studio. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel-600">
            Designing What's Next.
          </p>
        </div>
      </div>
    </footer>
  );
}
