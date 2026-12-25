/**
 * Reusable GSAP animation presets shared across sections and interactive components.
 * Kept centralized so motion timing & easing stay cohesive throughout the portfolio.
 */
export const MOTION_EASE = {
  expoOut: 'power4.out',
  smooth: 'power3.out',
  soft: 'power2.out',
  spring: 'back.out(1.5)',
};

export const REVEAL_PRESETS = {
  fadeUp: {
    from: { opacity: 0, y: 34 },
    to: { opacity: 1, y: 0, duration: 0.85, ease: MOTION_EASE.smooth },
  },
  fadeScale: {
    from: { opacity: 0, y: 26, scale: 0.96 },
    to: { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: MOTION_EASE.expoOut },
  },
  fadeLeft: {
    from: { opacity: 0, x: -32 },
    to: { opacity: 1, x: 0, duration: 0.8, ease: MOTION_EASE.smooth },
  },
  fadeRight: {
    from: { opacity: 0, x: 32 },
    to: { opacity: 1, x: 0, duration: 0.8, ease: MOTION_EASE.smooth },
  },
};

export const SCROLL_TRIGGER_DEFAULTS = {
  start: 'top 86%',
  once: true,
};

export const STAGGER_DEFAULTS = {
  tight: 0.06,
  normal: 0.1,
  relaxed: 0.14,
};
