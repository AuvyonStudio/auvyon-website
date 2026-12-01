/**
 * Realistic CSS/SVG website-preview mockups for the three AUVYON studio concepts.
 * Each renders a believable browser window with a distinct layout, palette,
 * and typographic identity — no external image dependencies.
 */

type Variant = 'noir' | 'forma' | 'ember';

export default function WebsitePreview({ variant }: { variant: Variant }) {
  if (variant === 'noir') return <NoirPreview />;
  if (variant === 'forma') return <FormaPreview />;
  return <EmberPreview />;
}

/* Shared browser chrome */
function Chrome({ children, url }: { children: React.ReactNode; url: string }) {
  return (
    <div className="absolute inset-0 flex flex-col">
      {/* Top bar */}
      <div className="flex items-center gap-1.5 border-b border-white/[0.08] bg-graphite-800/80 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/10" />
        <span className="h-2 w-2 rounded-full bg-white/[0.07]" />
        <span className="ml-3 flex-1 truncate font-mono text-[8px] uppercase tracking-[0.15em] text-steel-600">
          {url}
        </span>
      </div>
      {/* Body */}
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/* ── Noir Atelier — luxury fashion / e-commerce ─────────────────────── */
function NoirPreview() {
  return (
    <Chrome url="noir-atelier.com">
      <div className="absolute inset-0 bg-[#0c0c0e]">
        {/* Nav */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
          <span className="font-display text-[10px] font-bold tracking-[0.3em] text-white/90">NOIR</span>
          <div className="flex gap-3 font-mono text-[6px] uppercase tracking-[0.2em] text-white/40">
            <span>Collection</span><span>Atelier</span><span>Journal</span>
          </div>
        </div>
        {/* Hero split */}
        <div className="flex h-[58%]">
          {/* Editorial figure */}
          <div className="relative w-[42%] bg-gradient-to-b from-[#1a1a1f] to-[#0a0a0c]">
            <div className="absolute inset-0 grain opacity-20" />
            {/* Silhouette form */}
            <svg viewBox="0 0 100 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
              <ellipse cx="50" cy="38" rx="9" ry="11" fill="rgba(229,231,235,0.13)" />
              <path d="M42 48 Q50 52 58 48 L64 92 Q50 100 36 92 Z" fill="rgba(229,231,235,0.09)" />
              <path d="M44 92 L42 140 M56 92 L58 140" stroke="rgba(229,231,235,0.08)" strokeWidth="2" fill="none" />
            </svg>
          </div>
          {/* Copy */}
          <div className="flex flex-1 flex-col justify-center px-4">
            <span className="font-mono text-[6px] uppercase tracking-[0.25em] text-white/30">FW / 26</span>
            <span className="mt-2 font-display text-[13px] font-bold leading-[1.05] tracking-tight text-white/90">
              The Monochrome<br />Collection
            </span>
            <span className="mt-2 font-mono text-[6px] uppercase tracking-[0.15em] text-white/40">Shop the Edit →</span>
          </div>
        </div>
        {/* Product rail */}
        <div className="flex h-[24%] gap-px border-t border-white/[0.06] bg-white/[0.04]">
          {[0,1,2,3].map((i) => (
            <div key={i} className="relative flex-1 bg-[#0f0f12]">
              <div className="absolute inset-2 border border-white/[0.05]" />
              <div className="absolute bottom-1.5 left-2 font-mono text-[5px] uppercase tracking-widest text-white/25">
                0{i+1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

/* ── Forma Architecture — minimal portfolio ─────────────────────────── */
function FormaPreview() {
  return (
    <Chrome url="forma.studio">
      <div className="absolute inset-0 bg-[#111214]">
        {/* Nav */}
        <div className="flex items-center justify-between px-4 py-2.5">
          <span className="font-display text-[10px] font-semibold tracking-[0.25em] text-white/85">FORMA</span>
          <div className="flex gap-3 font-mono text-[6px] uppercase tracking-[0.2em] text-white/35">
            <span>Projects</span><span>Studio</span><span>Contact</span>
          </div>
        </div>
        {/* Large architectural image block */}
        <div className="relative mx-4 h-[44%] overflow-hidden border border-white/[0.06]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1c1f24] via-[#16181c] to-[#0e0f12]" />
          {/* Building geometry */}
          <svg viewBox="0 0 200 120" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
            <rect x="20" y="20" width="60" height="80" fill="rgba(229,231,235,0.06)" />
            <rect x="80" y="10" width="40" height="90" fill="rgba(229,231,235,0.04)" />
            <rect x="120" y="30" width="50" height="70" fill="rgba(229,231,235,0.07)" />
            <line x1="0" y1="100" x2="200" y2="100" stroke="rgba(229,231,235,0.1)" strokeWidth="0.4" />
            {/* Window grid */}
            {Array.from({length:4}).map((_,r)=>Array.from({length:3}).map((_,c)=>(
              <rect key={`${r}-${c}`} x={26+c*16} y={28+r*16} width="8" height="10" fill="rgba(229,231,235,0.03)" stroke="rgba(229,231,235,0.06)" strokeWidth="0.2" />
            )))}
          </svg>
          <div className="absolute bottom-2 left-3 font-mono text-[6px] uppercase tracking-[0.2em] text-white/40">
            Project 014 / Concrete & Light
          </div>
        </div>
        {/* Project list */}
        <div className="mx-4 mt-3 space-y-1.5">
          {['Concrete & Light','Folded Plane','Atrium House'].map((t,i)=>(
            <div key={t} className="flex items-center justify-between border-b border-white/[0.05] py-1.5">
              <span className="font-display text-[8px] font-medium text-white/70">{t}</span>
              <span className="font-mono text-[5px] uppercase tracking-widest text-white/25">0{i+1}</span>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

/* ── Ember & Oak — restaurant / hospitality ─────────────────────────── */
function EmberPreview() {
  return (
    <Chrome url="emberandoak.com">
      <div className="absolute inset-0 bg-[#14110d]">
        {/* Nav */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
          <span className="font-display text-[9px] font-semibold tracking-[0.15em] text-[#d9c9b0]/90">EMBER & OAK</span>
          <div className="flex gap-2.5 font-mono text-[6px] uppercase tracking-[0.18em] text-[#d9c9b0]/45">
            <span>Menu</span><span>Story</span><span>Reserve</span>
          </div>
        </div>
        {/* Hero */}
        <div className="relative h-[46%] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#1f1a14] via-[#16120d] to-[#0e0c09]" />
          {/* Warm glow */}
          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-2xl" style={{background:'radial-gradient(circle,#3a2a18,transparent 70%)'}} />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-[6px] uppercase tracking-[0.3em] text-[#d9c9b0]/40">Est. Fireplace Dining</span>
            <span className="mt-2 font-display text-[14px] font-bold leading-tight tracking-tight text-[#e8dcc8]">
              Fire, Smoke<br />& Patience
            </span>
            <span className="mt-2 border border-[#d9c9b0]/20 px-3 py-1 font-mono text-[5px] uppercase tracking-[0.2em] text-[#d9c9b0]/60">
              Reserve a Table
            </span>
          </div>
        </div>
        {/* Menu preview */}
        <div className="grid grid-cols-2 gap-px border-t border-white/[0.06] bg-white/[0.03]">
          {[
            {n:'Oak-Smoked Rib',p:'₹1,450'},
            {n:'Ember Vegetables',p:'₹680'},
            {n:'Charred Scallops',p:'₹920'},
            {n:'Smoked Old Fashioned',p:'₹520'},
          ].map((d)=>(
            <div key={d.n} className="flex items-center justify-between bg-[#14110d] px-3 py-2">
              <span className="font-display text-[7px] font-medium text-[#e8dcc8]/80">{d.n}</span>
              <span className="font-mono text-[6px] text-[#d9c9b0]/50">{d.p}</span>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}
