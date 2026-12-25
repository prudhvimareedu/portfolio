import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks';

const RING_RADIUS = 18;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let rafId = null;

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
      setShowTopBtn(scrollTop > 380);
      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  return (
    <>
      {/* Top gradient reading progress bar */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[var(--z-progress)] h-[2.5px]"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left will-change-transform"
          style={{
            backgroundImage: 'var(--gradient-brand)',
            transform: `scaleX(${progress / 100})`,
            boxShadow: '0 0 12px rgba(6, 182, 212, 0.45)',
          }}
        />
      </div>

      {/* Floating scroll-to-top circular progress button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
        aria-label="Scroll back to top"
        title="Back to top"
        className={`fixed bottom-5 right-5 z-[var(--z-header)] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 sm:bottom-7 sm:right-7 ${
          showTopBtn ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-glass-strong)',
          color: 'var(--text-heading)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="2"
          />
          <circle
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="url(#scrollRingGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
          />
          <defs>
            <linearGradient id="scrollRingGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
        <ArrowUp className="relative z-10 h-4 w-4" />
      </button>
    </>
  );
}
