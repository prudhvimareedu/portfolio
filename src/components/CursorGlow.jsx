import { useEffect, useRef } from 'react';
import { useMediaQuery, usePrefersReducedMotion } from '../hooks';

/**
 * Subtle GPU-composited cursor spotlight rendered only on fine-pointer desktops.
 */
export function CursorGlow() {
  const glowRef = useRef(null);
  const isFinePointer = useMediaQuery('(pointer: fine)');
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!isFinePointer || reducedMotion || !glowRef.current) return undefined;

    const el = glowRef.current;
    let rafId = null;
    let targetX = -400;
    let targetY = -400;

    const commit = () => {
      el.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      rafId = null;
    };

    const handleMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      el.style.opacity = '1';
      if (rafId === null) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    const handleLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer || reducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[var(--z-cursor)] h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-500"
      style={{
        background: 'radial-gradient(circle, var(--cursor-spotlight) 0%, transparent 68%)',
        willChange: 'transform',
      }}
    />
  );
}
