import { useEffect } from 'react';

/**
 * Drives cinematic parallax scenes. Each element marked
 * `data-parallax-scene` gets its own loop; inner elements marked
 * `data-parallax-layer` (1 = nearest … 3 = farthest) shift subtly with
 * pointer position (desktop) or device orientation (touch).
 *
 * Also sets `--px` / `--py` custom properties (-1 … 1) on each scene so
 * lighting layers can respond to the pointer, and optionally tilts the
 * whole scene in 3D when `data-parallax-tilt` is present.
 *
 * After ~2.5s without pointer input the scene drifts on a slow idle path
 * so it always feels alive. Respects prefers-reduced-motion.
 */
export function useParallaxScene() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const scenes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-parallax-scene]'),
    );
    if (scenes.length === 0) return;

    const cleanups: Array<() => void> = [];

    for (const scene of scenes) {
      const layers = Array.from(
        scene.querySelectorAll<HTMLElement>('[data-parallax-layer]'),
      );
      if (layers.length === 0) continue;

      const tilt = scene.hasAttribute('data-parallax-tilt');
      const maxShift = 9;
      const idleAmp = 0.28;

      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let idleT = Math.random() * 100; // desync idle phase across scenes
      let lastInput = -Infinity;
      let raf = 0;
      let lastTime = performance.now();

      const tick = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        // Idle drift when the pointer has been still for a while
        if (now - lastInput > 2500) {
          idleT += dt * 0.45;
          targetX = Math.sin(idleT * 0.9) * idleAmp;
          targetY = Math.cos(idleT * 0.7) * idleAmp * 0.7;
        }

        currentX += (targetX - currentX) * 0.055;
        currentY += (targetY - currentY) * 0.055;

        for (const layer of layers) {
          const depth = Number(layer.dataset.parallaxLayer || 1);
          // Nearest layer moves most, farthest moves least (classic parallax)
          const factor = (4 - depth) / 3;
          layer.style.transform = `translate3d(${(currentX * factor * maxShift).toFixed(3)}px, ${(currentY * factor * maxShift).toFixed(3)}px, 0)`;
        }

        // Expose pointer position for lighting layers
        scene.style.setProperty('--px', currentX.toFixed(4));
        scene.style.setProperty('--py', currentY.toFixed(4));

        if (tilt) {
          scene.style.transform = `rotateY(${(currentX * 2.4).toFixed(3)}deg) rotateX(${(-currentY * 2.4).toFixed(3)}deg)`;
        }

        raf = requestAnimationFrame(tick);
      };

      const onPointerMove = (e: PointerEvent) => {
        const rect = scene.getBoundingClientRect();
        targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        lastInput = performance.now();
      };
      const onPointerLeave = () => {
        lastInput = -Infinity; // hand back to idle drift
      };
      const onOrient = (e: DeviceOrientationEvent) => {
        if (e.gamma === null || e.beta === null) return;
        targetX = Math.max(-1, Math.min(1, e.gamma / 30));
        targetY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
      };

      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      if (isCoarse) {
        window.addEventListener('deviceorientation', onOrient);
      } else {
        scene.addEventListener('pointermove', onPointerMove);
        scene.addEventListener('pointerleave', onPointerLeave);
      }
      raf = requestAnimationFrame(tick);

      cleanups.push(() => {
        cancelAnimationFrame(raf);
        scene.removeEventListener('pointermove', onPointerMove);
        scene.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('deviceorientation', onOrient);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);
}
