import { useCallback, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks';

/**
 * Reusable glassmorphic card with layered depth, specular hover sheen,
 * and optional GPU-composited 3D pointer tilt (automatically disabled on touch/reduced motion).
 */
export function Card({
  as = 'div',
  tilt = false,
  interactive = true,
  className = '',
  children,
  style,
  ...props
}) {
  const Tag = as;
  const cardRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = useCallback(
    (event) => {
      if (!tilt || reducedMotion || !cardRef.current) return;
      if (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 900) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - y) * 5;
      const rotateY = (x - 0.5) * 5;

      cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`;
      cardRef.current.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      cardRef.current.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    },
    [tilt, reducedMotion],
  );

  const handleMouseLeave = useCallback(() => {
    if (!tilt || !cardRef.current) return;
    cardRef.current.style.transform = '';
  }, [tilt]);

  return (
    <Tag
      ref={cardRef}
      onMouseMove={tilt ? handleMouseMove : undefined}
      onMouseLeave={tilt ? handleMouseLeave : undefined}
      className={`glass-surface glass-sheen relative rounded-[var(--radius-xl)] ${
        interactive ? 'glass-surface-interactive' : ''
      } ${className}`.trim()}
      style={{
        willChange: tilt ? 'transform' : undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}
