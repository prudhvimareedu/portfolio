import { useEffect, useRef } from 'react';
import { gsap, registerGsap } from '../animations/gsapConfig';
import { REVEAL_PRESETS, SCROLL_TRIGGER_DEFAULTS, STAGGER_DEFAULTS } from '../animations/presets';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * Animates descendants marked with `[data-reveal]` when the container enters the viewport.
 * Automatically respects prefers-reduced-motion and cleans up via gsap.context().
 */
export function useScrollReveal({
  preset = 'fadeUp',
  stagger = STAGGER_DEFAULTS.normal,
  start = SCROLL_TRIGGER_DEFAULTS.start,
  delay = 0,
} = {}) {
  const containerRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const scope = containerRef.current;
    if (!scope || reducedMotion) return undefined;

    registerGsap();
    const config = REVEAL_PRESETS[preset] || REVEAL_PRESETS.fadeUp;

    const ctx = gsap.context(() => {
      const targets = scope.querySelectorAll('[data-reveal]');
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        config.from,
        {
          ...config.to,
          delay,
          stagger,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: scope,
            start,
            once: SCROLL_TRIGGER_DEFAULTS.once,
          },
        },
      );
    }, scope);

    return () => ctx.revert();
  }, [preset, stagger, start, delay, reducedMotion]);

  return containerRef;
}
