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
    from: { opacity: 0, y: 28 },
    to: { opacity: 1, y: 0, duration: 0.78, ease: MOTION_EASE.smooth },
  },
  fadeScale: {
    from: { opacity: 0, y: 24, scale: 0.96 },
    to: { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: MOTION_EASE.expoOut },
  },
  fadeLeft: {
    from: { opacity: 0, x: -28 },
    to: { opacity: 1, x: 0, duration: 0.78, ease: MOTION_EASE.smooth },
  },
  fadeRight: {
    from: { opacity: 0, x: 28 },
    to: { opacity: 1, x: 0, duration: 0.78, ease: MOTION_EASE.smooth },
  },
};

export const SCROLL_TRIGGER_DEFAULTS = {
  start: 'top 88%',
  once: true,
};

export const STAGGER_DEFAULTS = {
  tight: 0.055,
  normal: 0.09,
  relaxed: 0.13,
};

export const MAGNETIC_DEFAULTS = {
  strength: 0.24,
  maxOffset: 8,
};

export const PARALLAX_DEFAULTS = {
  heroStageY: -36,
  heroFloorY: 42,
};
