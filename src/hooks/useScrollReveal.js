import { useEffect, useRef } from 'react';
import { gsap, registerGsap, ScrollTrigger } from '../animations/gsapConfig';
import { REVEAL_PRESETS, SCROLL_TRIGGER_DEFAULTS, STAGGER_DEFAULTS } from '../animations/presets';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * ScrollTrigger-backed reveal choreography with:
 *  - Dedicated entrance for `[data-reveal-heading]` blocks
 *  - Batched row-by-row entrance for `[data-reveal]` items in tall grids
 *  - Full cleanup via `gsap.context().revert()` and reduced-motion bypass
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
      const headings = scope.querySelectorAll('[data-reveal-heading]');
      if (headings.length) {
        headings.forEach((heading) => {
          const children = heading.querySelectorAll('[data-heading-line]');
          if (children.length) {
            gsap.fromTo(
              children,
              { opacity: 0, y: 22 },
              {
                opacity: 1,
                y: 0,
                duration: 0.72,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: heading,
                  start,
                  once: SCROLL_TRIGGER_DEFAULTS.once,
                },
              },
            );
          }
        });
      }

      const targets = Array.from(scope.querySelectorAll('[data-reveal]'));
      if (targets.length) {
        const revealBatch = (batch) => {
          gsap.to(batch, {
            ...config.to,
            delay,
            stagger,
            overwrite: true,
            clearProps: 'transform,opacity',
          });
        };

        gsap.set(targets, config.from);
        ScrollTrigger.batch(targets, {
          start,
          once: SCROLL_TRIGGER_DEFAULTS.once,
          onEnter: revealBatch,
          onLeave: revealBatch,
          onEnterBack: revealBatch,
        });
      }
    }, scope);

    return () => ctx.revert();
  }, [preset, stagger, start, delay, reducedMotion]);

  return containerRef;
}
