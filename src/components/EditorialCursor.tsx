import { useEffect, useRef } from 'react';

export function EditorialCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    const ring = ringRef.current;
    if (!ring) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;
    let visible = false;

    const interactiveSelector =
      'a, button, [role="tab"], input, select, textarea, .product-card, .studio-card, .tech-card';

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const inOverlay = Boolean(
        el?.closest('[role="dialog"], .modal-backdrop, .drawer, .pdp-modal')
      );
      if (inOverlay) {
        visible = false;
        ring.classList.remove('is-visible', 'is-active');
        return;
      }
      if (!visible) {
        visible = true;
        ring.classList.add('is-visible');
      }
      const isInteractive = Boolean(el?.closest(interactiveSelector));
      ring.classList.toggle('is-active', isInteractive);
    };

    const onLeave = () => {
      visible = false;
      ring.classList.remove('is-visible', 'is-active');
    };

    const onDown = () => ring.classList.add('is-pressed');
    const onUp = () => ring.classList.remove('is-pressed');

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      ring.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return <div ref={ringRef} className="editorial-cursor" aria-hidden="true" />;
}
