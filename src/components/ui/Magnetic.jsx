import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { MAGNETIC_DEFAULTS } from '../../animations/presets';
import { usePrefersReducedMotion } from '../../hooks';

/**
 * Subtle magnetic displacement wrapper for primary CTAs on fine-pointer desktops.
 * Automatically inert on touch devices and when prefers-reduced-motion is enabled.
 */
export function Magnetic({
  strength = MAGNETIC_DEFAULTS.strength,
  maxOffset = MAGNETIC_DEFAULTS.maxOffset,
  className = '',
  children,
}) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.42, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.42, ease: 'power3.out' });

    const clamp = (val) => Math.max(-maxOffset, Math.min(maxOffset, val));

    const handleMove = (event) => {
      const rect = el.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
      xTo(clamp(dx));
      yTo(clamp(dy));
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', handleMove);
    el.addEventListener('pointerleave', handleLeave);

    return () => {
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [strength, maxOffset, reducedMotion]);

  return (
    <span ref={ref} className={`inline-flex ${className}`.trim()}>
      {children}
    </span>
  );
}
