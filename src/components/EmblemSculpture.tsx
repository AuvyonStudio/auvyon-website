import { useEffect, useRef } from 'react';

export default function EmblemSculpture() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const objectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const object = objectRef.current;
    if (!scene || !object) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tiltX = -4;
    let tiltY = -7;
    let targetTiltX = -4;
    let targetTiltY = -7;
    let idle = Math.random() * 20;
    let interacting = false;
    let dragging = false;
    let raf = 0;
    let last = performance.now();

    if (reduced) {
      object.style.transform = 'rotateX(-4deg) rotateY(-7deg)';
      return;
    }

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      idle += dt;

      if (!interacting) {
        targetTiltX = -4 + Math.sin(idle * 0.42) * 1.4;
        targetTiltY = -7 + Math.cos(idle * 0.3) * 2.1;
      }

      tiltX += (targetTiltX - tiltX) * 0.06;
      tiltY += (targetTiltY - tiltY) * 0.06;
      const floatY = Math.sin(idle * 0.5) * 1.8;
      const turn = Math.sin(idle * 0.25) * 1.1;

      object.style.transform = `translateY(${floatY.toFixed(2)}px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${(tiltY + turn).toFixed(2)}deg)`;
      scene.style.setProperty('--light-x', `${(50 + tiltY * 1.5).toFixed(2)}%`);
      scene.style.setProperty('--light-y', `${(40 - tiltX * 1.3).toFixed(2)}%`);
      raf = requestAnimationFrame(frame);
    };

    const setTarget = (clientX: number, clientY: number) => {
      const rect = scene.getBoundingClientRect();
      targetTiltY = ((clientX - rect.left) / rect.width - 0.5) * 25 - 4;
      targetTiltX = -((clientY - rect.top) / rect.height - 0.5) * 15 - 4;
      interacting = true;
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' || dragging) setTarget(event.clientX, event.clientY);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        dragging = true;
        scene.setPointerCapture(event.pointerId);
        setTarget(event.clientX, event.clientY);
      }
    };
    const release = () => {
      dragging = false;
      interacting = false;
    };

    scene.addEventListener('pointermove', onPointerMove);
    scene.addEventListener('pointerdown', onPointerDown);
    scene.addEventListener('pointerup', release);
    scene.addEventListener('pointercancel', release);
    scene.addEventListener('pointerleave', release);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      scene.removeEventListener('pointermove', onPointerMove);
      scene.removeEventListener('pointerdown', onPointerDown);
      scene.removeEventListener('pointerup', release);
      scene.removeEventListener('pointercancel', release);
      scene.removeEventListener('pointerleave', release);
    };
  }, []);

  return (
    <div ref={sceneRef} className="relative h-full w-full touch-none select-none" style={{ perspective: '850px' }} aria-hidden="true">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(150px circle at var(--light-x, 50%) var(--light-y, 40%), rgba(199,201,206,0.09), transparent 72%)',
        }}
      />

      <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
        <div
          ref={objectRef}
          className="relative h-[170px] w-[min(84vw,260px)]"
          style={{ transformStyle: 'preserve-3d', transformOrigin: '50% 55%' }}
        >
          <svg viewBox="0 0 300 200" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
            <defs>
              <linearGradient id="infinite-surface" x1="0.08" y1="0" x2="0.88" y2="1">
                <stop offset="0%" stopColor="#f5f5f5" />
                <stop offset="22%" stopColor="#c7c9ce" />
                <stop offset="46%" stopColor="#737780" />
                <stop offset="65%" stopColor="#d4d6da" />
                <stop offset="100%" stopColor="#51555d" />
              </linearGradient>
              <linearGradient id="infinite-side" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#555a63" />
                <stop offset="36%" stopColor="#292d34" />
                <stop offset="100%" stopColor="#08090b" />
              </linearGradient>
              <linearGradient id="infinite-edge" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#737780" stopOpacity="0.3" />
                <stop offset="48%" stopColor="#f5f5f5" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#737780" stopOpacity="0.28" />
              </linearGradient>
              <radialGradient id="infinite-shadow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Contact shadow keeps the single object grounded */}
            <ellipse cx="150" cy="181" rx="102" ry="10" fill="url(#infinite-shadow)" />

            {/* Underside: the same continuous ribbon, offset to reveal thickness */}
            <path
              d="M52 157 C43 101 77 53 128 42 C181 31 229 61 232 103 C235 139 204 163 168 164 L130 160 L151 127"
              stroke="url(#infinite-side)"
              strokeWidth="32"
              strokeLinecap="butt"
              strokeLinejoin="round"
              transform="translate(0 8)"
            />

            {/* Lower side face along the controlled angular fold */}
            <path d="M168 164 L130 160 L151 127 L158 134 L143 157 L171 156 Z" fill="#17191d" stroke="rgba(199,201,206,0.16)" strokeWidth="0.7" />

            {/* Clean beveled end at the start of the manufactured strip */}
            <path d="M52 141 L52 173 L68 167 L66 139 Z" fill="url(#infinite-side)" stroke="rgba(199,201,206,0.22)" strokeWidth="0.7" />

            {/* Primary continuous metallic ribbon surface */}
            <path
              d="M52 157 C43 101 77 53 128 42 C181 31 229 61 232 103 C235 139 204 163 168 164 L130 160 L151 127"
              stroke="url(#infinite-surface)"
              strokeWidth="26"
              strokeLinecap="butt"
              strokeLinejoin="round"
            />

            {/* Engineered edge highlights follow the dominant twist */}
            <path
              d="M54 151 C49 100 80 60 129 49 C177 39 218 63 224 100"
              stroke="url(#infinite-edge)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path d="M168 151 L130 147 L151 119" stroke="rgba(245,245,245,0.52)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />

            {/* Subtle manufactured seam at the angular fold */}
            <path d="M129 160 L151 127" stroke="rgba(8,9,11,0.34)" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-7 left-1/2 h-5 w-[min(76vw,220px)] -translate-x-1/2" style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.7), transparent 70%)' }} />
    </div>
  );
}
